import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestNotesService } from './request-notes.service';
import { RequestNotesController } from './request-notes.controller';
import { RequestNote } from '../db/index.js';
import { BloodRequest } from '../db/index.js';

@Module({
  imports: [TypeOrmModule.forFeature([RequestNote, BloodRequest])],
  controllers: [RequestNotesController],
  providers: [RequestNotesService],
  exports: [RequestNotesService],
})
export class RequestNotesModule {}
