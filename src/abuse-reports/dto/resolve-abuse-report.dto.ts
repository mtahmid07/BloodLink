import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ReportStatus } from '../entities/abuse-report.entity';

export class ResolveAbuseReportDto {
  @IsEnum(ReportStatus)
  @IsNotEmpty()
  status!: ReportStatus;

  @IsString()
  @IsNotEmpty()
  resolutionNote!: string;
}