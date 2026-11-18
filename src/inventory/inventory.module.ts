import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BloodInventory } from '../db/index.js';
import { InventoryService } from './inventory.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([BloodInventory])],
  providers: [InventoryService],
  exports: [InventoryService],
})
export class InventoryModule {}
