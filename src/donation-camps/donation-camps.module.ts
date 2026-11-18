import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DonationCamp } from '../db/index.js';
import { DonationCampsController } from './donation-camps.controller.js';
import { DonationCampsService } from './donation-camps.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([DonationCamp])],
  controllers: [DonationCampsController],
  providers: [DonationCampsService],
  exports: [DonationCampsService],
})
export class DonationCampsModule {}
