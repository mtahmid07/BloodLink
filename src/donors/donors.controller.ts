import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { DonorsService } from './donors.service.js';
import { CreateDonorProfileDto } from './dtos/create-donor-profile.dto.js';
import { UpdateDonorProfileDto } from './dtos/update-donor-profile.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles/roles.guard.js';   // Member 4 writes this (teacher's version works too)
import { Roles } from '../auth/roles/roles.decorator.js';     // Member 4 writes this
import { Role } from '../db/index.js';

// Same shape as the teacher's UsersController: @UseGuards + @Roles on each route.
@Controller('donors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DonorsController {
  constructor(private readonly donors: DonorsService) {}

  // ---- Donor's own profile (/donors/me) ----  (declare BEFORE ':id' routes!)
  @Post('me') @Roles(Role.DONOR)
  create(@Req() req: Request, @Body() dto: CreateDonorProfileDto) {
    return this.donors.createMine((req.user as any).id, dto);
  }

  @Get('me') @Roles(Role.DONOR)
  getMine(@Req() req: Request) { return this.donors.getMine((req.user as any).id); }

  @Patch('me') @Roles(Role.DONOR)
  update(@Req() req: Request, @Body() dto: UpdateDonorProfileDto) {
    return this.donors.updateMine((req.user as any).id, dto);
  }

  @Delete('me') @Roles(Role.DONOR) @HttpCode(204)
  remove(@Req() req: Request) { return this.donors.removeMine((req.user as any).id); }

  @Get('me/eligibility') @Roles(Role.DONOR)
  eligibility(@Req() req: Request) { return this.donors.myEligibility((req.user as any).id); }

  // ---- Staff / Admin browse (second role => requirement R3) ----
  @Get() @Roles(Role.HOSPITAL_STAFF, Role.ADMIN)
  findAll(
    @Query('page') page?: string, @Query('limit') limit?: string,
    @Query('bloodGroup') bloodGroup?: string, @Query('city') city?: string,
  ) {
    return this.donors.findAll(Number(page) || 1, Number(limit) || 10, bloodGroup, city);
  }

  @Get(':id') @Roles(Role.HOSPITAL_STAFF, Role.ADMIN)
  findOne(@Param('id', ParseIntPipe) id: number) { return this.donors.findOne(id); }
}
