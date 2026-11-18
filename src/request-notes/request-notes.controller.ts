import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { RequestNotesService } from './request-notes.service';
import { CreateRequestNoteDto } from './dto/create-request-note.dto';
import { UpdateRequestNoteDto } from './dto/update-request-note.dto';
import { FilterRequestNoteDto } from './dto/filter-request-note.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RequestNote } from './entities/request-note.entity';

@ApiTags('Request Notes')
@Controller('request-notes')
export class RequestNotesController {
  constructor(private readonly requestNotesService: RequestNotesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new request note' })
  @ApiResponse({ status: 201, description: 'Request note successfully created.', type: RequestNote })
  create(@Body() createDto: CreateRequestNoteDto) {
    return this.requestNotesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all request notes with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'List of request notes with pagination metadata.' })
  findAll(@Query() filterDto: FilterRequestNoteDto) {
    return this.requestNotesService.findAll(filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single request note by ID' })
  @ApiResponse({ status: 200, description: 'Request note details found.', type: RequestNote })
  @ApiResponse({ status: 404, description: 'Request note not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.requestNotesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a request note by ID' })
  @ApiResponse({ status: 200, description: 'Request note successfully updated.', type: RequestNote })
  @ApiResponse({ status: 404, description: 'Request note not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateRequestNoteDto,
  ) {
    return this.requestNotesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a request note by ID' })
  @ApiResponse({ status: 200, description: 'Request note successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Request note not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.requestNotesService.remove(id);
  }
}