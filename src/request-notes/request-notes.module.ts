import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestNotesService } from './request-notes.service';
import { RequestNotesController } from './request-notes.controller';
import { RequestNote } from './entities/request-note.entity';
import { BloodRequest } from '../blood-requests/entities/blood-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RequestNote, BloodRequest])],
  controllers: [RequestNotesController],
  providers: [RequestNotesService],
  exports: [RequestNotesService],
})
export class RequestNotesModule {}
