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
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { FilterPatientDto } from './dto/filter-patient.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Patient } from './entities/patient.entity';

@ApiTags('Patients')
@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new patient record' })
  @ApiResponse({ status: 201, description: 'Patient successfully created.', type: Patient })
  create(@Body() createPatientDto: CreatePatientDto) {
    return this.patientsService.create(createPatientDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all patients with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'List of patients with pagination metadata.' })
  findAll(@Query() filterDto: FilterPatientDto) {
    return this.patientsService.findAll(filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single patient by ID' })
  @ApiResponse({ status: 200, description: 'Patient details found.', type: Patient })
  @ApiResponse({ status: 404, description: 'Patient not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.patientsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a patient record by ID' })
  @ApiResponse({ status: 200, description: 'Patient successfully updated.', type: Patient })
  @ApiResponse({ status: 404, description: 'Patient not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePatientDto: UpdatePatientDto,
  ) {
    return this.patientsService.update(id, updatePatientDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a patient record by ID' })
  @ApiResponse({ status: 200, description: 'Patient successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Patient not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.patientsService.remove(id);
  }
}