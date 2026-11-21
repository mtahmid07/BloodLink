import { Controller, Get, Post, Body } from '@nestjs/common';
import { HospitalsService } from './hospitals.service';
import { CreateHospitalDto } from './dto/create-hospital.dto';

@Controller('hospitals')
export class HospitalsController {
  constructor(private readonly hospitalsService: HospitalsService) {}

  @Post()
  async create(@Body() dto: CreateHospitalDto) {
    return await this.hospitalsService.create(dto);
  }

  @Get()
  async findAll() {
    return await this.hospitalsService.findAll();
  }
}