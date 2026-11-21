import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Req, UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles/roles.guard.js';
import { Roles } from '../auth/roles/roles.decorator.js';
import { Role } from '../db/index.js';
import { CampRegistrationsService } from './camp-registrations.service.js';
import { CreateCampRegistrationDto } from './dtos/create-camp-registration.dto.js';

@Controller('camp-registrations')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.DONOR)
export class CampRegistrationsController {
  constructor(private readonly service: CampRegistrationsService) {}

  @Post()
  register(@Req() req: Request, @Body() dto: CreateCampRegistrationDto) {
    return this.service.register((req.user as any).id, dto);
  }

  @Get('me')
  mine(@Req() req: Request) { return this.service.listMine((req.user as any).id); }

  @Delete(':campId') @HttpCode(204)
  cancel(@Req() req: Request, @Param('campId', ParseIntPipe) campId: number) {
    return this.service.cancel((req.user as any).id, campId);
  }
}
