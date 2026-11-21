import { ConflictException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { DonorProfile } from '../db/index.js';
import { TempEligibilityService } from './temp-eligibility.service.js';

const settings: Record<string, string> = {
  DONATION_COOLDOWN_DAYS: '90',
  DONOR_MIN_AGE: '18',
  DONOR_MAX_AGE: '60',
  DONOR_MIN_WEIGHT_KG: '50',
};

function makeProfile(changes: Partial<DonorProfile> = {}): DonorProfile {
  return {
    dateOfBirth: new Date('1998-05-10'),
    weightKg: 70,
    isAvailable: true,
    lastDonationDate: null,
    ...changes,
  } as DonorProfile;
}

describe('TempEligibilityService', () => {
  let service: TempEligibilityService;
  const now = new Date('2026-11-20T10:00:00Z');

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TempEligibilityService,
        {
          provide: ConfigService,
          useValue: { get: (key: string) => settings[key] },
        },
      ],
    }).compile();
    service = module.get<TempEligibilityService>(TempEligibilityService);
  });

  it('accepts a donor who meets every rule', () => {
    expect(service.check(makeProfile(), now).eligible).toBe(true);
  });

  it('refuses a donor inside the cooldown and gives the next date', () => {
    const profile = makeProfile({ lastDonationDate: new Date('2026-11-10') });
    const result = service.check(profile, now);
    expect(result.eligible).toBe(false);
    expect(result.nextEligibleDate).not.toBeNull();
    expect(() => service.assertEligible(profile, now)).toThrow(
      ConflictException,
    );
  });

  it('refuses a donor below the minimum weight', () => {
    const result = service.check(makeProfile({ weightKg: 40 }), now);
    expect(result.reasons).toContain('Weight is below the minimum');
  });

  it('refuses a donor who marked themselves unavailable', () => {
    expect(
      service.check(makeProfile({ isAvailable: false }), now).eligible,
    ).toBe(false);
  });
});
