import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampRegistration, DonationCamp, DonorProfile } from '../db/index.js';
import { DonorsModule } from '../donors/donors.module.js'; // exports EligibilityService
import { CampRegistrationsController } from './camp-registrations.controller.js';
import { CampRegistrationsService } from './camp-registrations.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([CampRegistration, DonationCamp, DonorProfile]), DonorsModule],
  controllers: [CampRegistrationsController],
  providers: [CampRegistrationsService],
})
export class CampRegistrationsModule {}
