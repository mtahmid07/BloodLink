import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DonorProfile } from '../db/index.js';
import { DonorsService } from './donors.service.js';
import { DonorsController } from './donors.controller.js';
import { EligibilityService } from './eligibility.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([DonorProfile])],
  controllers: [DonorsController],
  providers: [DonorsService, EligibilityService],
  exports: [EligibilityService, TypeOrmModule], // other members need EligibilityService
})
export class DonorsModule {}
