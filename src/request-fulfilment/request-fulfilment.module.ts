import { Module } from '@nestjs/common';
import { RequestFulfilmentController } from './request-fulfilment.controller.js';
import { RequestFulfilmentService } from './request-fulfilment.service.js';

@Module({
  controllers: [RequestFulfilmentController],
  providers: [RequestFulfilmentService],
})
export class RequestFulfilmentModule {}
