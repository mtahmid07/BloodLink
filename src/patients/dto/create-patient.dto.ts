import { IsString, IsNotEmpty, IsOptional, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePatientDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name: string;

  @ApiProperty({ example: 'A+' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 5)
  bloodGroup: string;

  @ApiProperty({ example: 'Dhaka, Bangladesh' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 255)
  address: string;

  @ApiProperty({ example: '+8801712345678' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 20)
  contactNumber: string;

  @ApiPropertyOptional({ example: 'Diabetic patient, needs careful handling.' })
  @IsString()
  @IsOptional()
  medicalHistory?: string;
}