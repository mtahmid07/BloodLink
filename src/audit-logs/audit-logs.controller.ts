import { Controller, Get, Post, Body } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';

@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Post()
  async create(@Body() dto: CreateAuditLogDto) {
    return await this.auditLogsService.create(dto);
  }

  @Get()
  async findAll() {
    return await this.auditLogsService.findAll();
  }
}