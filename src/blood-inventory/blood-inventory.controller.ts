import { Controller, Get, Post, Body } from '@nestjs/common';
import { BloodInventoryService } from './blood-inventory.service';
import { CreateBloodInventoryDto } from './dto/create-blood-inventory.dto';

@Controller('blood-inventory')
export class BloodInventoryController {
  constructor(private readonly inventoryService: BloodInventoryService) {}

  @Post()
  async createOrUpdate(@Body() dto: CreateBloodInventoryDto) {
    return await this.inventoryService.createOrUpdate(dto);
  }

  @Get()
  async findAll() {
    return await this.inventoryService.findAll();
  }
}