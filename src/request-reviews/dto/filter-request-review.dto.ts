import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationQueryDto } from '../../common/helpers/pagination.helper';

export class FilterRequestReviewDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 1, description: 'Filter reviews by blood request ID' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  bloodRequestId?: number;

  @ApiPropertyOptional({ example: 5, description: 'Filter reviews by rating' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number;
}