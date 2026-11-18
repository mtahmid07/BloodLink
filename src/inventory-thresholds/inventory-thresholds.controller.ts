import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import type { Request } from 'express';
import { Role } from '../db/index.js';
import { actorOf } from '../common/utils/hospital-scope.js';
import { TempJwtGuard } from '../temp-auth/temp-jwt.guard.js';
import { TempRolesGuard } from '../temp-auth/temp-roles.guard.js';
import { TempRoles } from '../temp-auth/temp-roles.decorator.js';
import { InventoryThresholdsService } from './inventory-thresholds.service.js';
import { CreateThresholdDto } from './dtos/create-threshold.dto.js';
import { UpdateThresholdDto } from './dtos/update-threshold.dto.js';
import { QueryThresholdDto } from './dtos/query-threshold.dto.js';

@Controller('inventory-thresholds')
@UseGuards(TempJwtGuard, TempRolesGuard)
@TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN)
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class InventoryThresholdsController {
  constructor(private readonly thresholdsService: InventoryThresholdsService) {}

  @Get()
  findAll(@Query() q: QueryThresholdDto, @Req() req: Request) {
    return this.thresholdsService.findAll(actorOf(req), q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.thresholdsService.findOne(id, actorOf(req));
  }

  @Post()
  create(@Body() dto: CreateThresholdDto, @Req() req: Request) {
    return this.thresholdsService.create(dto, actorOf(req));
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateThresholdDto,
    @Req() req: Request,
  ) {
    return this.thresholdsService.update(id, dto, actorOf(req));
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    await this.thresholdsService.remove(id, actorOf(req));
    return { message: 'Threshold deleted' };
  }
}
