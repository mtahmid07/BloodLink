import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import type { FindOptionsWhere } from 'typeorm';
import {
  BloodInventory,
  InventoryThreshold,
  LedgerType,
  Role,
} from '../db/index.js';
import {
  assertHospitalAccess,
  type HospitalActor,
} from '../common/utils/hospital-scope.js';
import { recordLedger } from './ledger.helper.js';
import { CreateInventoryDto } from './dtos/create-inventory.dto.js';
import { AdjustInventoryDto } from './dtos/adjust-inventory.dto.js';
import { QueryInventoryDto } from './dtos/query-inventory.dto.js';
import { dbErrorCode } from '../common/utils/db-error.js';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(BloodInventory)
    private readonly inventoryRepo: Repository<BloodInventory>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(q: QueryInventoryDto) {
    const where: FindOptionsWhere<BloodInventory> = {};
    if (q.hospitalId !== undefined) where.hospitalId = q.hospitalId;
    if (q.bloodGroup) where.bloodGroup = q.bloodGroup;
    if (q.componentType) where.componentType = q.componentType;

    const [items, total] = await this.inventoryRepo.findAndCount({
      where,
      order: { id: 'DESC' },
      skip: (q.page - 1) * q.limit,
      take: q.limit,
    });

    return {
      data: items,
      meta: {
        page: q.page,
        limit: q.limit,
        total,
        totalPages: Math.ceil(total / q.limit),
      },
    };
  }

  async findOne(id: number): Promise<BloodInventory> {
    const row = await this.inventoryRepo.findOne({ where: { id } });
    if (!row) {
      throw new NotFoundException('Inventory row not found');
    }
    return row;
  }

  async create(dto: CreateInventoryDto, actor: HospitalActor) {
    const hospitalId = assertHospitalAccess(actor, dto.hospitalId);

    return this.dataSource.transaction(async (manager) => {
      const exists = await manager.findOne(BloodInventory, {
        where: {
          hospitalId,
          bloodGroup: dto.bloodGroup,
          componentType: dto.componentType,
        },
      });
      if (exists) {
        throw new ConflictException(
          'Inventory already exists for this hospital, blood group and component',
        );
      }

      const row = await manager.save(
        manager.create(BloodInventory, {
          hospitalId,
          bloodGroup: dto.bloodGroup,
          componentType: dto.componentType,
          unitsAvailable: dto.unitsAvailable,
        }),
      );

      if (dto.unitsAvailable > 0) {
        await recordLedger(
          manager,
          row.id,
          LedgerType.IN,
          dto.unitsAvailable,
          'INITIAL_STOCK',
          'INVENTORY',
          row.id,
        );
      }
      return row;
    });
  }

  async adjust(id: number, dto: AdjustInventoryDto, actor: HospitalActor) {
    return this.dataSource.transaction(async (manager) => {
      const row = await manager.findOne(BloodInventory, {
        where: { id },
        lock: { mode: 'pessimistic_write' },
      });
      if (!row) {
        throw new NotFoundException('Inventory row not found');
      }
      assertHospitalAccess(actor, row.hospitalId);

      const newTotal = row.unitsAvailable + dto.delta;
      if (newTotal < 0) {
        throw new ConflictException(
          `Stock cannot go below zero (available: ${row.unitsAvailable})`,
        );
      }

      row.unitsAvailable = newTotal;
      await manager.save(row);
      await recordLedger(
        manager,
        row.id,
        dto.delta > 0 ? LedgerType.IN : LedgerType.OUT,
        Math.abs(dto.delta),
        dto.reason,
        'ADJUSTMENT',
        row.id,
      );
      return row;
    });
  }

  async remove(id: number, actor: HospitalActor): Promise<void> {
    const row = await this.findOne(id);
    assertHospitalAccess(actor, row.hospitalId);
    if (row.unitsAvailable > 0) {
      throw new ConflictException(
        'Cannot delete inventory while units are still available',
      );
    }
    try {
      await this.inventoryRepo.remove(row);
    } catch (e) {
      if (dbErrorCode(e) === '23503') {
        throw new ConflictException(
          'Inventory has ledger history and cannot be deleted',
        );
      }
      throw e;
    }
  }

  async lowStock(actor: HospitalActor, hospitalId?: number) {
    const qb = this.inventoryRepo
      .createQueryBuilder('i')
      .innerJoin(
        InventoryThreshold,
        't',
        't.hospitalId = i.hospitalId AND t.bloodGroup = i.bloodGroup AND t.componentType = i.componentType',
      )
      .select('i.id', 'inventoryId')
      .addSelect('i.hospitalId', 'hospitalId')
      .addSelect('i.bloodGroup', 'bloodGroup')
      .addSelect('i.componentType', 'componentType')
      .addSelect('i.unitsAvailable', 'unitsAvailable')
      .addSelect('t.minUnits', 'minUnits')
      .where('i.unitsAvailable < t.minUnits')
      .orderBy('i.id', 'ASC');

    if (actor.role === Role.ADMIN) {
      if (hospitalId !== undefined) {
        qb.andWhere('i.hospitalId = :hospitalId', { hospitalId });
      }
    } else {
      qb.andWhere('i.hospitalId = :hospitalId', {
        hospitalId: assertHospitalAccess(actor, hospitalId),
      });
    }

    const rows = await qb.getRawMany<{
      inventoryId: number;
      hospitalId: number;
      bloodGroup: string;
      componentType: string;
      unitsAvailable: number;
      minUnits: number;
    }>();
    return rows.map((r) => ({ ...r, shortage: r.minUnits - r.unitsAvailable }));
  }
}
