import { Controller, Get, Post, Body } from '@nestjs/common';
import { BloodRequestsService } from './blood-requests.service';
import { CreateBloodRequestDto } from './dto/create-blood-request.dto';

@Controller('blood-requests')
export class BloodRequestsController {
  constructor(private readonly bloodRequestsService: BloodRequestsService) {}

  @Post()
  async create(@Body() dto: CreateBloodRequestDto) {
    return await this.bloodRequestsService.create(dto);
  }

  @Get()
  async findAll() {
    return await this.bloodRequestsService.findAll();
  }
}