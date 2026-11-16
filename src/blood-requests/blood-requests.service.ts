import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BloodRequest } from './entities/blood-request.entity';
import { CreateBloodRequestDto } from './dto/create-blood-request.dto';

@Injectable()
export class BloodRequestsService {
  constructor(
    @InjectRepository(BloodRequest)
    private readonly bloodRequestRepository: Repository<BloodRequest>,
  ) {}

  async create(dto: CreateBloodRequestDto): Promise<BloodRequest> {
    const bloodRequest = this.bloodRequestRepository.create(dto);
    return await this.bloodRequestRepository.save(bloodRequest);
  }

  async findAll(): Promise<BloodRequest[]> {
    return await this.bloodRequestRepository.find();
  }
}