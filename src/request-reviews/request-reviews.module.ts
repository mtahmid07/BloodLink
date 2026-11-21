import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestReviewsService } from './request-reviews.service';
import { RequestReviewsController } from './request-reviews.controller';
import { RequestReview } from '../db/index.js';
import { BloodRequest } from '../db/index.js';

@Module({
  imports: [TypeOrmModule.forFeature([RequestReview, BloodRequest])],
  controllers: [RequestReviewsController],
  providers: [RequestReviewsService],
  exports: [RequestReviewsService],
})
export class RequestReviewsModule {}