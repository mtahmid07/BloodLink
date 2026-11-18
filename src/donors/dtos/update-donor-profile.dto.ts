import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateDonorProfileDto } from './create-donor-profile.dto.js';


export class UpdateDonorProfileDto extends PartialType(
  OmitType(CreateDonorProfileDto, ['dateOfBirth', 'bloodGroup'] as const),
) {}
