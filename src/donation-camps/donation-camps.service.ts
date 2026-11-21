import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, ILike, Repository } from 'typeorm';
import type { FindOptionsWhere } from 'typeorm';
import { CampStatus, DonationCamp, Role } from '../db/index.js';
import {
  assertHospitalAccess,
  type AuthActor,
} from '../common/utils/hospital-scope.js';
import { CreateCampDto } from './dtos/create-camp.dto.js';
import { UpdateCampDto } from './dtos/update-camp.dto.js';
import { QueryCampDto } from './dtos/query-camp.dto.js';
import { dbErrorCode } from '../common/utils/db-error.js';

@Injectable()
export class DonationCampsService {
  constructor(
    @InjectRepository(DonationCamp)
    private readonly campRepo: Repository<DonationCamp>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(actor: AuthActor, q: QueryCampDto) {
    const where: FindOptionsWhere<DonationCamp> = {};
    if (actor.role === Role.DONOR) {
      where.status = CampStatus.OPEN;
    } else if (q.status) {
      where.status = q.status;
    }
    if (q.hospitalId !== undefined) where.hospitalId = q.hospitalId;
    if (q.city) where.city = ILike(`%${q.city}%`);

    const [items, total] = await this.campRepo.findAndCount({
      where,
      order: { campDate: 'ASC' },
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

  async findOne(id: number, actor: AuthActor): Promise<DonationCamp> {
    const camp = await this.campRepo.findOne({ where: { id } });
    if (
      !camp ||
      (actor.role === Role.DONOR && camp.status !== CampStatus.OPEN)
    ) {
      throw new NotFoundException('Camp not found');
    }
    return camp;
  }

  async create(dto: CreateCampDto, actor: AuthActor) {
    const hospitalId = assertHospitalAccess(actor, dto.hospitalId);
    if (dto.campDate.getTime() <= Date.now()) {
      throw new BadRequestException('campDate must be in the future');
    }
    const camp = this.campRepo.create({
      hospitalId,
      title: dto.title,
      venue: dto.venue,
      city: dto.city,
      campDate: dto.campDate,
      capacity: dto.capacity,
      createdById: actor.id,
    });
    return this.campRepo.save(camp);
  }

  async update(id: number, dto: UpdateCampDto, actor: AuthActor) {
    return this.dataSource.transaction(async (manager) => {
      const camp = await manager.findOne(DonationCamp, {
        where: { id },
        lock: { mode: 'pessimistic_write' },
      });
      if (!camp) {
        throw new NotFoundException('Camp not found');
      }
      assertHospitalAccess(actor, camp.hospitalId);

      if (
        camp.status === CampStatus.CANCELLED ||
        camp.status === CampStatus.COMPLETED
      ) {
        throw new ConflictException(
          'A cancelled or completed camp cannot be edited',
        );
      }
      if (dto.capacity !== undefined && dto.capacity < camp.registeredCount) {
        throw new ConflictException(
          `Capacity cannot be below the ${camp.registeredCount} registrations`,
        );
      }
      if (dto.campDate !== undefined && dto.campDate.getTime() <= Date.now()) {
        throw new BadRequestException('campDate must be in the future');
      }

      if (dto.title !== undefined) camp.title = dto.title;
      if (dto.venue !== undefined) camp.venue = dto.venue;
      if (dto.city !== undefined) camp.city = dto.city;
      if (dto.campDate !== undefined) camp.campDate = dto.campDate;
      if (dto.capacity !== undefined) camp.capacity = dto.capacity;

      if (dto.status) {
        camp.status = dto.status;
      } else {
        camp.status =
          camp.registeredCount >= camp.capacity
            ? CampStatus.FULL
            : CampStatus.OPEN;
      }
      return manager.save(camp);
    });
  }

  async remove(id: number, actor: AuthActor): Promise<void> {
    const camp = await this.findOne(id, actor);
    assertHospitalAccess(actor, camp.hospitalId);
    if (camp.registeredCount > 0) {
      throw new ConflictException(
        'Camp has registrations and cannot be deleted',
      );
    }
    try {
      await this.campRepo.remove(camp);
    } catch (e) {
      if (dbErrorCode(e) === '23503') {
        throw new ConflictException(
          'Camp is linked to other records and cannot be deleted',
        );
      }
      throw e;
    }
  }
}
