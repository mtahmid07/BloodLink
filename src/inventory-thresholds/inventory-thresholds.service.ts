import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { FindOptionsWhere } from 'typeorm';
import { InventoryThreshold, Role } from '../db/index.js';
import {
  assertHospitalAccess,
  type HospitalActor,
} from '../common/utils/hospital-scope.js';
import { CreateThresholdDto } from './dtos/create-threshold.dto.js';
import { UpdateThresholdDto } from './dtos/update-threshold.dto.js';
import { QueryThresholdDto } from './dtos/query-threshold.dto.js';

@Injectable()
export class InventoryThresholdsService {
  constructor(
    @InjectRepository(InventoryThreshold)
    private readonly thresholdRepo: Repository<InventoryThreshold>,
  ) {}

  async findAll(actor: HospitalActor, q: QueryThresholdDto) {
    const where: FindOptionsWhere<InventoryThreshold> = {};
    if (actor.role === Role.ADMIN) {
      if (q.hospitalId !== undefined) where.hospitalId = q.hospitalId;
    } else {
      where.hospitalId = assertHospitalAccess(actor, q.hospitalId);
    }
    if (q.bloodGroup) where.bloodGroup = q.bloodGroup;
    if (q.componentType) where.componentType = q.componentType;

    const [items, total] = await this.thresholdRepo.findAndCount({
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

  async findOne(id: number, actor: HospitalActor): Promise<InventoryThreshold> {
    const row = await this.thresholdRepo.findOne({ where: { id } });
    if (!row) {
      throw new NotFoundException('Threshold not found');
    }
    assertHospitalAccess(actor, row.hospitalId);
    return row;
  }

  async create(dto: CreateThresholdDto, actor: HospitalActor) {
    const hospitalId = assertHospitalAccess(actor, dto.hospitalId);
    const exists = await this.thresholdRepo.findOne({
      where: {
        hospitalId,
        bloodGroup: dto.bloodGroup,
        componentType: dto.componentType,
      },
    });
    if (exists) {
      throw new ConflictException(
        'A threshold already exists for this hospital, blood group and component',
      );
    }
    const row = this.thresholdRepo.create({
      hospitalId,
      bloodGroup: dto.bloodGroup,
      componentType: dto.componentType,
      minUnits: dto.minUnits,
    });
    return this.thresholdRepo.save(row);
  }

  async update(id: number, dto: UpdateThresholdDto, actor: HospitalActor) {
    const row = await this.findOne(id, actor);
    row.minUnits = dto.minUnits;
    return this.thresholdRepo.save(row);
  }

  async remove(id: number, actor: HospitalActor): Promise<void> {
    const row = await this.findOne(id, actor);
    await this.thresholdRepo.remove(row);
  }
}
