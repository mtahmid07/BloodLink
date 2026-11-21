import { PartialType } from '@nestjs/swagger';
import { CreateRequestNoteDto } from './create-request-note.dto';

export class UpdateRequestNoteDto extends PartialType(CreateRequestNoteDto) {}