import { IsString, IsNotEmpty, IsOptional, IsInt, Min, Max, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRequestReviewDto {
  @ApiProperty({ example: 5, description: 'Rating from 1 to 5' })
  @IsInt()
  @Min(1)
  @Max(5)
  @IsNotEmpty()
  rating: number;

  @ApiPropertyOptional({ example: 'Very fast response and helpful coordination!' })
  @IsString()
  @IsOptional()
  comment?: string;

  @ApiPropertyOptional({ example: 'Sarah Ahmed' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  reviewerName?: string;

  @ApiProperty({ example: 1, description: 'ID of the associated blood request' })
  @IsInt()
  @IsNotEmpty()
  bloodRequestId: number;
}