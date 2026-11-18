import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsIn, IsOptional } from 'class-validator';
import { CampStatus } from '../../db/index.js';
import { CreateCampDto } from './create-camp.dto.js';

export class UpdateCampDto extends PartialType(
  OmitType(CreateCampDto, ['hospitalId'] as const),
) {
  @IsOptional()
  @IsIn([CampStatus.CANCELLED, CampStatus.COMPLETED])
  status?: CampStatus;
}
