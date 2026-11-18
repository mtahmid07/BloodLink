import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryThreshold } from '../db/index.js';
import { InventoryThresholdsController } from './inventory-thresholds.controller.js';
import { InventoryThresholdsService } from './inventory-thresholds.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([InventoryThreshold])],
  controllers: [InventoryThresholdsController],
  providers: [InventoryThresholdsService],
})
export class InventoryThresholdsModule {}
