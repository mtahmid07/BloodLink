import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import {
  CampRegistration, CampStatus, DonationCamp, DonorProfile, RegistrationStatus,
} from '../db/index.js';
import { EligibilityService } from '../donors/eligibility.service.js';
import { CreateCampRegistrationDto } from './dtos/create-camp-registration.dto.js';

@Injectable()
export class CampRegistrationsService {
  constructor(
    @InjectDataSource() private readonly ds: DataSource,
    private readonly eligibility: EligibilityService,
  ) {}

  // D1: register. One transaction; the camp row is locked so two donors cannot take the last seat.
  register(donorId: number, dto: CreateCampRegistrationDto) {
    return this.ds.transaction(async (em) => {
      // 1) LOCK the camp row (SELECT ... FOR UPDATE). Everyone touching this camp now queues here.
      const camp = await em.findOne(DonationCamp, {
        where: { id: dto.campId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!camp) throw new NotFoundException('Camp not found');
      if (camp.status !== CampStatus.OPEN) throw new ConflictException(`Camp is ${camp.status}`);
      if (camp.campDate <= new Date()) throw new ConflictException('Camp date has already passed');

      // 2) Donor must have a profile and be eligible ON THE CAMP DATE (cooldown, age, weight...).
      const profile = await em.findOne(DonorProfile, { where: { userId: donorId } });
      if (!profile) throw new NotFoundException('Create your donor profile first');
      this.eligibility.assertEligible(profile, camp.campDate);

      // 3) Duplicate + capacity checks (safe: we hold the lock).
      if (await em.exists(CampRegistration, { where: { campId: camp.id, donorId } }))
        throw new ConflictException('You are already registered for this camp');
      if (camp.registeredCount >= camp.capacity) throw new ConflictException('Camp is full');

      // 4) Write both sides. Any throw below rolls EVERYTHING back automatically.
      const reg = await em.save(
        em.create(CampRegistration, {
          campId: camp.id, donorId,
          slotTime: dto.slotTime ? new Date(dto.slotTime) : null,
          note: dto.note ?? null,
        }),
      );
      camp.registeredCount += 1;
      if (camp.registeredCount === camp.capacity) camp.status = CampStatus.FULL;
      await em.save(camp);
      return reg;
    });
  }

  // D2: cancel. Same lock order (camp first) so register/cancel can never deadlock each other.
  cancel(donorId: number, campId: number) {
    return this.ds.transaction(async (em) => {
      const camp = await em.findOne(DonationCamp, {
        where: { id: campId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!camp) throw new NotFoundException('Camp not found');

      const reg = await em.findOne(CampRegistration, { where: { campId, donorId } });
      if (!reg) throw new NotFoundException('You are not registered for this camp');
      if (reg.status === RegistrationStatus.ATTENDED)
        throw new ConflictException('Attendance already recorded; cannot cancel');
      if (camp.status === CampStatus.COMPLETED || camp.status === CampStatus.CANCELLED || camp.campDate <= new Date())
        throw new ConflictException('This camp can no longer be changed');

      await em.remove(reg);
      camp.registeredCount = Math.max(0, camp.registeredCount - 1);
      if (camp.status === CampStatus.FULL) camp.status = CampStatus.OPEN; // seat freed
      await em.save(camp);
    });
  }

  listMine(donorId: number) {
    return this.ds.getRepository(CampRegistration).find({
      where: { donorId }, relations: { camp: true }, order: { createdAt: 'DESC' },
    });
  }
}
