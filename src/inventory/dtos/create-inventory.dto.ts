import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { BloodGroup, ComponentType } from '../../db/index.js';

export class CreateInventoryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  hospitalId?: number;

  @IsEnum(BloodGroup)
  bloodGroup: BloodGroup;

  @IsEnum(ComponentType)
  componentType: ComponentType;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  unitsAvailable: number;
}
