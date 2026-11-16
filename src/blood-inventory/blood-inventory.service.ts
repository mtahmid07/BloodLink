import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BloodInventory } from './entities/blood-inventory.entity';
import { CreateBloodInventoryDto } from './dto/create-blood-inventory.dto';

@Injectable()
export class BloodInventoryService {
  constructor(
    @InjectRepository(BloodInventory)
    private readonly inventoryRepository: Repository<BloodInventory>,
  ) {}

  async createOrUpdate(dto: CreateBloodInventoryDto): Promise<BloodInventory> {
    let inventory = await this.inventoryRepository.findOne({ where: { bloodGroup: dto.bloodGroup } });
    
    if (inventory) {
      inventory.unitsAvailable = dto.unitsAvailable;
    } else {
      inventory = this.inventoryRepository.create(dto);
    }
    
    return await this.inventoryRepository.save(inventory);
  }

  async findAll(): Promise<BloodInventory[]> {
    return await this.inventoryRepository.find();
  }
}