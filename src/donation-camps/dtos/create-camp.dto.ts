import { Type } from 'class-transformer';
import {
  IsDate,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateCampDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  hospitalId?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  venue: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  city: string;

  @Type(() => Date)
  @IsDate()
  campDate: Date;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000)
  capacity: number;
}
