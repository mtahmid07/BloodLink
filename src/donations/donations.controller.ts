import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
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
import { DonationsService } from './donations.service.js';
import { RecordDonationDto } from './dtos/record-donation.dto.js';
import { UpdateDonationDto } from './dtos/update-donation.dto.js';
import { QueryDonationDto } from './dtos/query-donation.dto.js';

@Controller('donations')
@UseGuards(TempJwtGuard, TempRolesGuard)
@TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN)
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class DonationsController {
  constructor(private readonly donationsService: DonationsService) {}

  @Post()
  record(
    @Body() dto: RecordDonationDto,
    @Req() req: Request,
    @Headers('x-simulate-failure') simulate?: string,
  ) {
    return this.donationsService.recordDonation(
      dto,
      actorOf(req),
      simulate === 'true',
    );
  }

  @Get()
  findAll(@Query() q: QueryDonationDto, @Req() req: Request) {
    return this.donationsService.findAll(actorOf(req), q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.donationsService.findOne(id, actorOf(req));
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDonationDto,
    @Req() req: Request,
  ) {
    return this.donationsService.update(id, dto, actorOf(req));
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.donationsService.voidDonation(id, actorOf(req));
  }
}
