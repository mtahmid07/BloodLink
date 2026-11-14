import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AbuseReportsController } from './abuse-reports.controller';
import { AbuseReportsService } from './abuse-reports.service';
import { AbuseReport } from './entities/abuse-report.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AbuseReport])],
  controllers: [AbuseReportsController],
  providers: [AbuseReportsService],
})
export class AbuseReportsModule {}