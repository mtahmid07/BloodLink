import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BloodRequest, BloodGroup, Patient } from '../db/index.js';
import { CreateBloodRequestDto } from './dto/create-blood-request.dto';
import { UpdateBloodRequestDto } from './dto/update-blood-request.dto';
import { FilterBloodRequestDto } from './dto/filter-blood-request.dto';
import { paginate, PaginationResult } from '../common/helpers/pagination.helper';

@Injectable()
export class BloodRequestsService {
  constructor(
    @InjectRepository(BloodRequest)
    private readonly bloodRequestRepository: Repository<BloodRequest>,
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
  ) {}

  async create(createDto: CreateBloodRequestDto): Promise<BloodRequest> {
    const patient = await this.patientRepository.findOne({
      where: { id: createDto.patientId },
    });
    if (!patient) {
      throw new NotFoundException(`Patient with ID ${createDto.patientId} not found`);
    }

    const bloodRequest = this.bloodRequestRepository.create({
      ...createDto,
      bloodGroup: createDto.bloodGroup as BloodGroup,
    });
    return await this.bloodRequestRepository.save(bloodRequest);
  }

  async findAll(filterDto: FilterBloodRequestDto): Promise<PaginationResult<BloodRequest>> {
    const { page, limit, bloodGroup, urgency, status, hospitalName } = filterDto;
    const queryBuilder = this.bloodRequestRepository
      .createQueryBuilder('request')
      .leftJoinAndSelect('request.patient', 'patient');

    if (bloodGroup) {
      queryBuilder.andWhere('request.bloodGroup = :bloodGroup', { bloodGroup });
    }

    if (urgency) {
      queryBuilder.andWhere('request.urgency = :urgency', { urgency });
    }

    if (status) {
      queryBuilder.andWhere('request.status = :status', { status });
    }

    if (hospitalName) {
      queryBuilder.andWhere('request.hospitalName LIKE :hospitalName', {
        hospitalName: `%${hospitalName}%`,
      });
    }

    queryBuilder.orderBy('request.createdAt', 'DESC');

    return await paginate<BloodRequest>(queryBuilder, { page, limit });
  }

  async findOne(id: number): Promise<BloodRequest> {
    const bloodRequest = await this.bloodRequestRepository.findOne({
      where: { id },
      relations: { patient: true },
    });
    if (!bloodRequest) {
      throw new NotFoundException(`Blood request with ID ${id} not found`);
    }
    return bloodRequest;
  }

  async update(id: number, updateDto: UpdateBloodRequestDto): Promise<BloodRequest> {
    const bloodRequest = await this.findOne(id);

    if (updateDto.patientId) {
      const patient = await this.patientRepository.findOne({
        where: { id: updateDto.patientId },
      });
      if (!patient) {
        throw new NotFoundException(`Patient with ID ${updateDto.patientId} not found`);
      }
    }

    Object.assign(bloodRequest, updateDto);
    return await this.bloodRequestRepository.save(bloodRequest);
  }

  async remove(id: number): Promise<void> {
    const bloodRequest = await this.findOne(id);
    await this.bloodRequestRepository.remove(bloodRequest);
  }
}