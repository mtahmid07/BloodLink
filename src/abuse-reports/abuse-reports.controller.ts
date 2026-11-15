import { Controller, Param, Patch, Body, ParseIntPipe, Post } from '@nestjs/common';
import { AbuseReportsService } from './abuse-reports.service';
import { ResolveAbuseReportDto } from './dto/resolve-abuse-report.dto';

@Controller('abuse-reports')
export class AbuseReportsController {
  constructor(private readonly abuseReportsService: AbuseReportsService) {}

  @Post(':id/resolve')
  async resolveReport(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ResolveAbuseReportDto,
  ) {
    const adminId = 1; 
    return await this.abuseReportsService.resolveReport(id, dto, adminId);
  }
}