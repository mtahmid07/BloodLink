import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Donation } from '../db/index.js';
import { DonationsController } from './donations.controller.js';
import { DonationsService } from './donations.service.js';
import { TempEligibilityService } from './temp-eligibility.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Donation])],
  controllers: [DonationsController],
  providers: [DonationsService, TempEligibilityService],
})
export class DonationsModule {}
