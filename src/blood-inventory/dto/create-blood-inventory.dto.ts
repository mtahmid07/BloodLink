import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateBloodInventoryDto {
  @IsNotEmpty()
  @IsString()
  bloodGroup!: string;

  @IsNotEmpty()
  @IsNumber()
  unitsAvailable!: number;
}