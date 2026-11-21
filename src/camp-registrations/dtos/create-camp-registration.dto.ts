import { Type } from 'class-transformer';
import { IsDateString, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateCampRegistrationDto {
  @Type(() => Number) @IsInt() @Min(1)
  campId: number;

  @IsOptional() @IsDateString()
  slotTime?: string;

  @IsOptional() @IsString() @MaxLength(500)
  note?: string;
}
