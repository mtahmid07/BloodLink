import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AbuseReport } from './entities/abuse-report.entity';
import { ResolveAbuseReportDto } from './dto/resolve-abuse-report.dto';

@Injectable()
export class AbuseReportsService {
  constructor(
    @InjectRepository(AbuseReport)
    private readonly abuseReportRepository: Repository<AbuseReport>,
  ) {}

  async resolveReport(id: number, dto: ResolveAbuseReportDto, adminId: number): Promise<AbuseReport> {
    const report = await this.abuseReportRepository.findOne({ where: { id } });

    if (!report) {
      throw new NotFoundException(`Abuse report with ID ${id} not found`);
    }

    report.status = dto.status;
    report.resolutionNote = dto.resolutionNote;

    report.resolvedBy = adminId; 

    return await this.abuseReportRepository.save(report);
  }
}