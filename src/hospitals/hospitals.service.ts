import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Hospital } from './entities/hospital.entity';
import { CreateHospitalDto } from './dto/create-hospital.dto';

@Injectable()
export class HospitalsService {
  constructor(
    @InjectRepository(Hospital)
    private readonly hospitalRepository: Repository<Hospital>,
  ) {}

  async create(dto: CreateHospitalDto): Promise<Hospital> {
    const hospital = this.hospitalRepository.create(dto);
    return await this.hospitalRepository.save(hospital);
  }

  async findAll(): Promise<Hospital[]> {
    return await this.hospitalRepository.find();
  }
}