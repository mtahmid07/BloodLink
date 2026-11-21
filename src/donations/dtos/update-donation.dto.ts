import { PartialType, PickType } from '@nestjs/mapped-types';
import { RecordDonationDto } from './record-donation.dto.js';

export class UpdateDonationDto extends PartialType(
  PickType(RecordDonationDto, ['notes', 'campId'] as const),
) {}
