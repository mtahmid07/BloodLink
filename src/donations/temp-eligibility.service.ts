import { ConflictException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DonorProfile } from '../db/index.js';

// Temporary copy of Member 3's EligibilityService. Delete it when his is merged.
@Injectable()
export class TempEligibilityService {
  constructor(private readonly config: ConfigService) {}

  check(p: DonorProfile, now = new Date()) {
    const reasons: string[] = [];
    const cooldown = Number(this.config.get('DONATION_COOLDOWN_DAYS'));
    const minAge = Number(this.config.get('DONOR_MIN_AGE'));
    const maxAge = Number(this.config.get('DONOR_MAX_AGE'));
    const age = this.ageInYears(p.dateOfBirth, now);

    if (age < minAge || age > maxAge) {
      reasons.push(`Age ${age} is outside the allowed range`);
    }
    if (Number(p.weightKg) < Number(this.config.get('DONOR_MIN_WEIGHT_KG'))) {
      reasons.push('Weight is below the minimum');
    }
    if (!p.isAvailable) {
      reasons.push('Donor marked themselves unavailable');
    }

    let next: Date | null = null;
    if (p.lastDonationDate) {
      next = new Date(
        new Date(p.lastDonationDate).getTime() + cooldown * 86400000,
      );
      if (next > now) {
        reasons.push(
          `Donated recently; eligible again on ${next.toISOString().slice(0, 10)}`,
        );
      }
    }
    return {
      eligible: reasons.length === 0,
      reasons,
      nextEligibleDate: next && next > now ? next : null,
    };
  }

  assertEligible(p: DonorProfile, now = new Date()) {
    const r = this.check(p, now);
    if (!r.eligible) {
      throw new ConflictException(r.reasons.join('; '));
    }
  }

  private ageInYears(dob: Date, now: Date) {
    const d = new Date(dob);
    let age = now.getFullYear() - d.getFullYear();
    const m = now.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
    return age;
  }
}
