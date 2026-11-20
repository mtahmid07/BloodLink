import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RequestReview } from './entities/request-review.entity';
import { CreateRequestReviewDto } from './dto/create-request-review.dto';
import { UpdateRequestReviewDto } from './dto/update-request-review.dto';
import { FilterRequestReviewDto } from './dto/filter-request-review.dto';
import { BloodRequest } from '../blood-requests/entities/blood-request.entity';
import { paginate, PaginationResult } from '../common/helpers/pagination.helper';

@Injectable()
export class RequestReviewsService {
  constructor(
    @InjectRepository(RequestReview)
    private readonly requestReviewRepository: Repository<RequestReview>,
    @InjectRepository(BloodRequest)
    private readonly bloodRequestRepository: Repository<BloodRequest>,
  ) {}

  async create(createDto: CreateRequestReviewDto): Promise<RequestReview> {
    const bloodRequest = await this.bloodRequestRepository.findOne({
      where: { id: createDto.bloodRequestId },
    });
    if (!bloodRequest) {
      throw new NotFoundException(`Blood request with ID ${createDto.bloodRequestId} not found`);
    }

    const requestReview = this.requestReviewRepository.create(createDto);
    return await this.requestReviewRepository.save(requestReview);
  }

  async findAll(filterDto: FilterRequestReviewDto): Promise<PaginationResult<RequestReview>> {
    const { page, limit, bloodRequestId, rating } = filterDto;
    const queryBuilder = this.requestReviewRepository
      .createQueryBuilder('review')
      .leftJoinAndSelect('review.bloodRequest', 'bloodRequest');

    if (bloodRequestId) {
      queryBuilder.andWhere('review.bloodRequestId = :bloodRequestId', { bloodRequestId });
    }

    if (rating) {
      queryBuilder.andWhere('review.rating = :rating', { rating });
    }

    queryBuilder.orderBy('review.createdAt', 'DESC');

    return await paginate<RequestReview>(queryBuilder, { page, limit });
  }

  async findOne(id: number): Promise<RequestReview> {
    const requestReview = await this.requestReviewRepository.findOne({
      where: { id },
      relations: { bloodRequest: true },
    });
    if (!requestReview) {
      throw new NotFoundException(`Request review with ID ${id} not found`);
    }
    return requestReview;
  }

  async update(id: number, updateDto: UpdateRequestReviewDto): Promise<RequestReview> {
    const requestReview = await this.findOne(id);

    if (updateDto.bloodRequestId) {
      const bloodRequest = await this.bloodRequestRepository.findOne({
        where: { id: updateDto.bloodRequestId },
      });
      if (!bloodRequest) {
        throw new NotFoundException(`Blood request with ID ${updateDto.bloodRequestId} not found`);
      }
    }

    Object.assign(requestReview, updateDto);
    return await this.requestReviewRepository.save(requestReview);
  }

  async remove(id: number): Promise<void> {
    const requestReview = await this.findOne(id);
    await this.requestReviewRepository.remove(requestReview);
  }
}