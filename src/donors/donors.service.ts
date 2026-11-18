import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DonorProfile } from '../db/index.js';
import { CreateDonorProfileDto } from './dtos/create-donor-profile.dto.js';
import { UpdateDonorProfileDto } from './dtos/update-donor-profile.dto.js';
import { EligibilityService } from './eligibility.service.js';

@Injectable()
export class DonorsService {
  // Same pattern as the teacher's UsersService: inject the Repository.
  constructor(
    @InjectRepository(DonorProfile) private readonly repo: Repository<DonorProfile>,
    private readonly eligibility: EligibilityService,
  ) {}

  async createMine(userId: number, dto: CreateDonorProfileDto) {
    const exists = await this.repo.findOne({ where: { userId } });
    if (exists) throw new ConflictException('You already have a donor profile'); // 409
    const profile = this.repo.create({ ...dto, userId }); // userId from the token, never the body
    return this.repo.save(profile);
  }

  async getMine(userId: number) {
    const p = await this.repo.findOne({ where: { userId } });
    if (!p) throw new NotFoundException('Create your donor profile first'); // 404
    return p;
  }

  async updateMine(userId: number, dto: UpdateDonorProfileDto) {
    const p = await this.getMine(userId);
    return this.repo.save(Object.assign(p, dto));
  }

  async removeMine(userId: number) {
    const p = await this.getMine(userId);
    // TODO (needs other members' tables): 409 while a response is ACCEPTED
    // or a camp registration is upcoming.
    await this.repo.remove(p);
  }

  async myEligibility(userId: number) {
    return this.eligibility.check(await this.getMine(userId));
  }

  // Admin / Staff only: paginated list (playbook: page default 1, limit default 10, max 100)
  async findAll(page = 1, limit = 10, bloodGroup?: string, city?: string) {
    const take = Math.min(Math.max(limit, 1), 100);
    const where: Record<string, unknown> = {};
    if (bloodGroup) where.bloodGroup = bloodGroup;
    if (city) where.city = city;
    const [items, total] = await this.repo.findAndCount({
      where, order: { id: 'DESC' }, skip: (Math.max(page, 1) - 1) * take, take,
    });
    return { items, total, page, limit: take };
  }

  async findOne(id: number) {
    const p = await this.repo.findOne({ where: { id } });
    if (!p) throw new NotFoundException('Donor not found');
    return p;
  }
}
