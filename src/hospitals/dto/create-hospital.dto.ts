import { IsNotEmpty, IsString, IsEmail, IsOptional } from 'class-validator';

export class CreateHospitalDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsString()
  address!: string;

  @IsNotEmpty()
  @IsString()
  city!: string;

  @IsNotEmpty()
  @IsString()
  phone!: string;

  @IsNotEmpty()
  @IsString()
  licenseNo!: string; 

  @IsOptional()
  @IsEmail()
  email?: string;
}