import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationQueryDto } from '../../common/helpers/pagination.helper';

export class FilterRequestNoteDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 1, description: 'Filter notes by blood request ID' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  bloodRequestId?: number;
}
