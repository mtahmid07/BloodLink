import { PartialType } from '@nestjs/swagger';
import { CreateRequestReviewDto } from './create-request-review.dto';

export class UpdateRequestReviewDto extends PartialType(CreateRequestReviewDto) {}