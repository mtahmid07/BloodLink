import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ReportStatus } from '../../db/index.js';

export class ResolveAbuseReportDto {
  @IsEnum(ReportStatus)
  @IsNotEmpty()
  status!: ReportStatus;

  @IsString()
  @IsNotEmpty()
  resolutionNote!: string;
}