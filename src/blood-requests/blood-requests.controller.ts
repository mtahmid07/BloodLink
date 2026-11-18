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
import { BloodRequestsService } from './blood-requests.service';
import { CreateBloodRequestDto } from './dto/create-blood-request.dto';
import { UpdateBloodRequestDto } from './dto/update-blood-request.dto';
import { FilterBloodRequestDto } from './dto/filter-blood-request.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BloodRequest } from './entities/blood-request.entity';

@ApiTags('Blood Requests')
@Controller('blood-requests')
export class BloodRequestsController {
  constructor(private readonly bloodRequestsService: BloodRequestsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new blood request' })
  @ApiResponse({ status: 201, description: 'Blood request successfully created.', type: BloodRequest })
  create(@Body() createDto: CreateBloodRequestDto) {
    return this.bloodRequestsService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all blood requests with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'List of blood requests with pagination metadata.' })
  findAll(@Query() filterDto: FilterBloodRequestDto) {
    return this.bloodRequestsService.findAll(filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single blood request by ID' })
  @ApiResponse({ status: 200, description: 'Blood request details found.', type: BloodRequest })
  @ApiResponse({ status: 404, description: 'Blood request not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bloodRequestsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a blood request by ID' })
  @ApiResponse({ status: 200, description: 'Blood request successfully updated.', type: BloodRequest })
  @ApiResponse({ status: 404, description: 'Blood request not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateBloodRequestDto,
  ) {
    return this.bloodRequestsService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a blood request by ID' })
  @ApiResponse({ status: 200, description: 'Blood request successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Blood request not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bloodRequestsService.remove(id);
  }
}