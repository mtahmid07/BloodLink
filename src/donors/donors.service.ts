import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DonorProfile } from './entities/donor-profile.entity';
import { EligibilityService } from './eligibility.service';

@Injectable()
export class DonorsService {
  constructor(
    @InjectRepository(DonorProfile)
    private donorProfileRepository: Repository<DonorProfile>,
    private eligibilityService: EligibilityService,
  ) {}

  async getDonorStatus(userId: number) {
    const profile = await this.donorProfileRepository.findOne({ where: { userId } });
    if (!profile) {
      return { message: 'Donor profile not found' };
    }

    const eligibility = this.eligibilityService.checkEligibility(profile.lastDonationDate);
    return {
      profile,
      eligibility,
    };
  }
}