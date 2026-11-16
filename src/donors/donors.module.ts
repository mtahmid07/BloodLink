import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DonorsController } from './donors.controller';
import { DonorsService } from './donors.service';
import { EligibilityService } from './eligibility.service';
import { DonorProfile } from './entities/donor-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DonorProfile])],
  controllers: [DonorsController],
  providers: [DonorsService, EligibilityService],
  exports: [DonorsService],
})
export class DonorsModule {}