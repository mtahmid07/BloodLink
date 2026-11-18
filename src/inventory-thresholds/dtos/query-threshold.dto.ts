import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator';
import { BloodGroup, ComponentType } from '../../db/index.js';

export class QueryThresholdDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit = 10;

  @IsOptional()
  @IsEnum(BloodGroup)
  bloodGroup?: BloodGroup;

  @IsOptional()
  @IsEnum(ComponentType)
  componentType?: ComponentType;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  hospitalId?: number;
}
