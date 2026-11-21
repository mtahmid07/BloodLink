import { IsString, IsNotEmpty, IsOptional, IsInt, IsEnum, IsDateString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RequestUrgency, RequestStatus } from '../entities/blood-request.entity';

export class CreateBloodRequestDto {
  @ApiProperty({ example: 'O+' })
  @IsString()
  @IsNotEmpty()
  bloodGroup: string;

  @ApiProperty({ example: 2, default: 1 })
  @IsInt()
  @Min(1)
  @IsOptional()
  unitsRequired?: number;

  @ApiProperty({ enum: RequestUrgency, example: RequestUrgency.HIGH })
  @IsEnum(RequestUrgency)
  @IsOptional()
  urgency?: RequestUrgency;

  @ApiProperty({ enum: RequestStatus, example: RequestStatus.PENDING })
  @IsEnum(RequestStatus)
  @IsOptional()
  status?: RequestStatus;

  @ApiProperty({ example: 'Dhaka Medical College Hospital' })
  @IsString()
  @IsNotEmpty()
  hospitalName: string;

  @ApiProperty({ example: '2026-11-25T10:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  neededBy: string;

  @ApiPropertyOptional({ example: 'Emergency surgery requirement' })
  @IsString()
  @IsOptional()
  reason?: string;

  @ApiProperty({ example: 1, description: 'ID of the patient making the request' })
  @IsInt()
  @IsNotEmpty()
  patientId: number;
}