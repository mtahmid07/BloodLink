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
import { DonationCampsService } from './donation-camps.service.js';
import { CreateCampDto } from './dtos/create-camp.dto.js';
import { UpdateCampDto } from './dtos/update-camp.dto.js';
import { QueryCampDto } from './dtos/query-camp.dto.js';

@Controller('donation-camps')
@UseGuards(TempJwtGuard, TempRolesGuard)
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class DonationCampsController {
  constructor(private readonly campsService: DonationCampsService) {}

  @Get()
  @TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN, Role.DONOR)
  findAll(@Query() q: QueryCampDto, @Req() req: Request) {
    return this.campsService.findAll(actorOf(req), q);
  }

  @Get(':id')
  @TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN, Role.DONOR)
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.campsService.findOne(id, actorOf(req));
  }

  @Post()
  @TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN)
  create(@Body() dto: CreateCampDto, @Req() req: Request) {
    return this.campsService.create(dto, actorOf(req));
  }

  @Patch(':id')
  @TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCampDto,
    @Req() req: Request,
  ) {
    return this.campsService.update(id, dto, actorOf(req));
  }

  @Delete(':id')
  @TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    await this.campsService.remove(id, actorOf(req));
    return { message: 'Camp deleted' };
  }
}
