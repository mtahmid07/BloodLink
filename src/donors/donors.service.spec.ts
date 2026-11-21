import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DonorProfile } from '../db/donor-profile.entity.js';
import { EligibilityService } from './eligibility.service.js';
import { DonorsService } from './donors.service.js';

describe('DonorsService', () => {
  let service: DonorsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DonorsService,
        {
          provide: getRepositoryToken(DonorProfile),
          useValue: {},
        },
        {
          provide: EligibilityService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<DonorsService>(DonorsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});