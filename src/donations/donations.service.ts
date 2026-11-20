import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Not, Repository } from 'typeorm';
import type { EntityManager, FindOptionsWhere } from 'typeorm';
import {
  BloodInventory,
  BloodRequest,
  Donation,
  DonationCamp,
  DonorProfile,
  InventoryTransaction,
  LedgerType,
  Role,
} from '../db/index.js';
import {
  assertHospitalAccess,
  type HospitalActor,
} from '../common/utils/hospital-scope.js';
import { dbErrorCode } from '../common/utils/db-error.js';
import { recordLedger } from '../inventory/ledger.helper.js';
import { TempEligibilityService } from './temp-eligibility.service.js';
import { RecordDonationDto } from './dtos/record-donation.dto.js';
import { UpdateDonationDto } from './dtos/update-donation.dto.js';
import { QueryDonationDto } from './dtos/query-donation.dto.js';

@Injectable()
export class DonationsService {
  constructor(
    @InjectRepository(Donation)
    private readonly donationRepo: Repository<Donation>,
    private readonly dataSource: DataSource,
    private readonly config: ConfigService,
    private readonly eligibilityService: TempEligibilityService,
  ) {}

  // S1: record a donation. Four tables change together.
  async recordDonation(
    dto: RecordDonationDto,
    actor: HospitalActor,
    simulateFailure = false,
  ) {
    const hospitalId = assertHospitalAccess(actor, dto.hospitalId);
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const profile = await qr.manager.findOne(DonorProfile, {
        where: { userId: dto.donorId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!profile) {
        throw new NotFoundException('Donor not found');
      }
      this.eligibilityService.assertEligible(profile, new Date());
      await this.assertLinks(qr.manager, hospitalId, dto);

      const donation = await qr.manager.save(
        qr.manager.create(Donation, {
          donorId: dto.donorId,
          hospitalId,
          requestId: dto.requestId ?? null,
          campId: dto.campId ?? null,
          units: dto.units,
          notes: dto.notes ?? null,
          donatedAt: new Date(),
        }),
      );

      profile.lastDonationDate = donation.donatedAt;
      await qr.manager.save(profile);

      let inv = await qr.manager.findOne(BloodInventory, {
        where: {
          hospitalId,
          bloodGroup: profile.bloodGroup,
          componentType: dto.componentType,
        },
        lock: { mode: 'pessimistic_write' },
      });
      if (!inv) {
        inv = qr.manager.create(BloodInventory, {
          hospitalId,
          bloodGroup: profile.bloodGroup,
          componentType: dto.componentType,
          unitsAvailable: 0,
        });
      }
      inv.unitsAvailable += dto.units;
      inv = await qr.manager.save(inv);

      await recordLedger(
        qr.manager,
        inv.id,
        LedgerType.IN,
        dto.units,
        'DONATION',
        'DONATION',
        donation.id,
      );

      if (simulateFailure && this.config.get('NODE_ENV') !== 'production') {
        throw new InternalServerErrorException(
          'Simulated failure before commit',
        );
      }

      await qr.commitTransaction();
      return donation;
    } catch (e) {
      await qr.rollbackTransaction();
      if (dbErrorCode(e) === '23505') {
        throw new ConflictException(
          'Stock row was created at the same time; please retry',
        );
      }
      throw e;
    } finally {
      await qr.release();
    }
  }

  async findAll(actor: HospitalActor, q: QueryDonationDto) {
    const where: FindOptionsWhere<Donation> = {};
    if (actor.role === Role.ADMIN) {
      if (q.hospitalId !== undefined) where.hospitalId = q.hospitalId;
    } else {
      where.hospitalId = assertHospitalAccess(actor, q.hospitalId);
    }
    if (q.donorId !== undefined) where.donorId = q.donorId;
    if (q.campId !== undefined) where.campId = q.campId;

    const [items, total] = await this.donationRepo.findAndCount({
      where,
      order: { donatedAt: 'DESC' },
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

  async findOne(id: number, actor: HospitalActor): Promise<Donation> {
    const row = await this.donationRepo.findOne({ where: { id } });
    if (!row) {
      throw new NotFoundException('Donation not found');
    }
    assertHospitalAccess(actor, row.hospitalId);
    return row;
  }

  async update(id: number, dto: UpdateDonationDto, actor: HospitalActor) {
    const row = await this.findOne(id, actor);
    if (dto.campId !== undefined) {
      await this.assertLinks(this.dataSource.manager, row.hospitalId, {
        campId: dto.campId,
      });
      row.campId = dto.campId;
    }
    if (dto.notes !== undefined) {
      row.notes = dto.notes;
    }
    return this.donationRepo.save(row);
  }

  // S3: void a recent donation and reverse its stock.
  async voidDonation(id: number, actor: HospitalActor) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const donation = await qr.manager.findOne(Donation, {
        where: { id },
        lock: { mode: 'pessimistic_write' },
      });
      if (!donation) {
        throw new NotFoundException('Donation not found');
      }
      assertHospitalAccess(actor, donation.hospitalId);

      const windowMs =
        Number(this.config.get('VOID_WINDOW_HOURS') ?? 24) * 3600000;
      if (Date.now() - donation.donatedAt.getTime() > windowMs) {
        throw new ConflictException(
          'The void window for this donation has passed',
        );
      }

      const profile = await qr.manager.findOne(DonorProfile, {
        where: { userId: donation.donorId },
        lock: { mode: 'pessimistic_write' },
      });

      const entry = await qr.manager.findOne(InventoryTransaction, {
        where: {
          referenceType: 'DONATION',
          referenceId: donation.id,
          type: LedgerType.IN,
        },
      });
      if (!entry) {
        throw new ConflictException(
          'This donation has no stock entry to reverse',
        );
      }

      const inv = await qr.manager.findOne(BloodInventory, {
        where: { id: entry.inventoryId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!inv || inv.unitsAvailable < donation.units) {
        throw new ConflictException(
          'Units from this donation have already been used',
        );
      }

      inv.unitsAvailable -= donation.units;
      await qr.manager.save(inv);
      await recordLedger(
        qr.manager,
        inv.id,
        LedgerType.OUT,
        donation.units,
        'VOID',
        'DONATION',
        donation.id,
      );

      if (profile) {
        const latest = await qr.manager.findOne(Donation, {
          where: { donorId: donation.donorId, id: Not(donation.id) },
          order: { donatedAt: 'DESC' },
        });
        profile.lastDonationDate = latest ? latest.donatedAt : null;
        await qr.manager.save(profile);
      }

      await qr.manager.remove(donation);
      await qr.commitTransaction();
      return { message: 'Donation voided' };
    } catch (e) {
      await qr.rollbackTransaction();
      throw e;
    } finally {
      await qr.release();
    }
  }

  private async assertLinks(
    manager: EntityManager,
    hospitalId: number,
    links: { requestId?: number; campId?: number },
  ) {
    if (links.campId !== undefined) {
      const camp = await manager.findOne(DonationCamp, {
        where: { id: links.campId },
      });
      if (!camp) {
        throw new NotFoundException('Camp not found');
      }
      if (camp.hospitalId !== hospitalId) {
        throw new ConflictException('Camp belongs to another hospital');
      }
    }
    if (links.requestId !== undefined) {
      const request = await manager.findOne(BloodRequest, {
        where: { id: links.requestId },
      });
      if (!request) {
        throw new NotFoundException('Blood request not found');
      }
    }
  }
}
