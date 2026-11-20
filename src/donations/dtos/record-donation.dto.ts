import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { ComponentType } from '../../db/index.js';

export class RecordDonationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  hospitalId?: number;

  @Type(() => Number)
  @IsInt()
  donorId: number;

  @IsEnum(ComponentType)
  componentType: ComponentType;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(2)
  units: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  requestId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  campId?: number;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}
