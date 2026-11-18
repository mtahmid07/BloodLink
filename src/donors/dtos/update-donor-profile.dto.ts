import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateDonorProfileDto } from './create-donor-profile.dto.js';

// Same trick as the teacher's UpdateUserDto (PartialType), but blood group and
// date of birth can never be changed after creation.
export class UpdateDonorProfileDto extends PartialType(
  OmitType(CreateDonorProfileDto, ['dateOfBirth', 'bloodGroup'] as const),
) {}
