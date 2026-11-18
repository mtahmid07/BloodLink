import {
  IsBoolean, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional,
  IsString, Max, MaxLength, Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { BloodGroup } from '../../db/index.js';

// No userId and no role here: the user id always comes from the token.
export class CreateDonorProfileDto {
  @IsEnum(BloodGroup, { message: 'bloodGroup must be one of A+, A-, B+, B-, AB+, AB-, O+, O-' })
  bloodGroup: BloodGroup;

  @IsDateString({}, { message: 'dateOfBirth must be a date like 2001-05-20' })
  dateOfBirth: string;

  @Type(() => Number)
  @IsNumber()
  @Min(30)
  @Max(200)
  weightKg: number;

  @IsOptional() @IsString() @MaxLength(20)
  gender?: string;

  @IsString() @IsNotEmpty() @MaxLength(100)
  city: string;

  @IsOptional() @IsString() @MaxLength(100)
  area?: string;

  @IsOptional() @IsBoolean()
  isAvailable?: boolean;
}
