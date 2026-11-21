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
import { RequestReviewsService } from './request-reviews.service';
import { CreateRequestReviewDto } from './dto/create-request-review.dto';
import { UpdateRequestReviewDto } from './dto/update-request-review.dto';
import { FilterRequestReviewDto } from './dto/filter-request-review.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RequestReview } from './entities/request-review.entity';

@ApiTags('Request Reviews')
@Controller('request-reviews')
export class RequestReviewsController {
  constructor(private readonly requestReviewsService: RequestReviewsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new request review' })
  @ApiResponse({ status: 201, description: 'Request review successfully created.', type: RequestReview })
  create(@Body() createDto: CreateRequestReviewDto) {
    return this.requestReviewsService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all request reviews with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'List of request reviews with pagination metadata.' })
  findAll(@Query() filterDto: FilterRequestReviewDto) {
    return this.requestReviewsService.findAll(filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single request review by ID' })
  @ApiResponse({ status: 200, description: 'Request review details found.', type: RequestReview })
  @ApiResponse({ status: 404, description: 'Request review not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.requestReviewsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a request review by ID' })
  @ApiResponse({ status: 200, description: 'Request review successfully updated.', type: RequestReview })
  @ApiResponse({ status: 404, description: 'Request review not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateRequestReviewDto,
  ) {
    return this.requestReviewsService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a request review by ID' })
  @ApiResponse({ status: 200, description: 'Request review successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Request review not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.requestReviewsService.remove(id);
  }
}