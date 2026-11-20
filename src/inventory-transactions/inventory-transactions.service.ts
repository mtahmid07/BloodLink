import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BloodInventory, InventoryTransaction, Role } from '../db/index.js';
import {
  assertHospitalAccess,
  type HospitalActor,
} from '../common/utils/hospital-scope.js';
import { QueryLedgerDto } from './dtos/query-ledger.dto.js';

@Injectable()
export class InventoryTransactionsService {
  constructor(
    @InjectRepository(InventoryTransaction)
    private readonly ledgerRepo: Repository<InventoryTransaction>,
  ) {}

  async findAll(actor: HospitalActor, q: QueryLedgerDto) {
    const qb = this.ledgerRepo
      .createQueryBuilder('t')
      .innerJoin(BloodInventory, 'i', 'i.id = t.inventoryId');

    if (actor.role === Role.ADMIN) {
      if (q.hospitalId !== undefined) {
        qb.andWhere('i.hospitalId = :hospitalId', { hospitalId: q.hospitalId });
      }
    } else {
      qb.andWhere('i.hospitalId = :hospitalId', {
        hospitalId: assertHospitalAccess(actor, q.hospitalId),
      });
    }
    if (q.inventoryId !== undefined) {
      qb.andWhere('t.inventoryId = :inventoryId', {
        inventoryId: q.inventoryId,
      });
    }
    if (q.type) {
      qb.andWhere('t.type = :type', { type: q.type });
    }
    if (q.from) {
      qb.andWhere('t.createdAt >= :fromDate', { fromDate: q.from });
    }
    if (q.to) {
      qb.andWhere('t.createdAt <= :toDate', { toDate: q.to });
    }

    const [items, total] = await qb
      .orderBy('t.id', 'DESC')
      .skip((q.page - 1) * q.limit)
      .take(q.limit)
      .getManyAndCount();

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

  async findOne(id: number, actor: HospitalActor) {
    const row = await this.ledgerRepo.findOne({
      where: { id },
      relations: { inventory: true },
    });
    if (!row) {
      throw new NotFoundException('Ledger entry not found');
    }
    assertHospitalAccess(actor, row.inventory.hospitalId);
    return row;
  }
}
