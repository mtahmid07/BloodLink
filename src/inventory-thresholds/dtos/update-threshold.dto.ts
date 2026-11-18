import { PickType } from '@nestjs/mapped-types';
import { CreateThresholdDto } from './create-threshold.dto.js';

export class UpdateThresholdDto extends PickType(CreateThresholdDto, [
  'minUnits',
] as const) {}
