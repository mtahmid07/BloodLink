import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateBloodRequestDto {
  @IsNotEmpty()
  @IsNumber()
  patientId!: number;

  @IsNotEmpty()
  @IsString()
  bloodGroup!: string;

  @IsNotEmpty()
  @IsNumber()
  unitsRequired!: number;
}