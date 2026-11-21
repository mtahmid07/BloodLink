import { IsString, IsNotEmpty, IsOptional, IsInt, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRequestNoteDto {
  @ApiProperty({ example: 'Donor verified and scheduled for morning donation.' })
  @IsString()
  @IsNotEmpty()
  note: string;

  @ApiPropertyOptional({ example: 'Dr. Rahman' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  addedBy?: string;

  @ApiProperty({ example: 1, description: 'ID of the associated blood request' })
  @IsInt()
  @IsNotEmpty()
  bloodRequestId: number;
}