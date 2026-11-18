import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  NotEquals,
} from 'class-validator';

export class AdjustInventoryDto {
  @Type(() => Number)
  @IsInt()
  @NotEquals(0)
  delta: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  reason: string;
}
