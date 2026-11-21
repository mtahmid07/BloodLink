import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RequestNote, BloodRequest } from '../db/index.js';
import { CreateRequestNoteDto } from './dto/create-request-note.dto';
import { UpdateRequestNoteDto } from './dto/update-request-note.dto';
import { FilterRequestNoteDto } from './dto/filter-request-note.dto';
import { paginate, PaginationResult } from '../common/helpers/pagination.helper';

@Injectable()
export class RequestNotesService {
  constructor(
    @InjectRepository(RequestNote)
    private readonly requestNoteRepository: Repository<RequestNote>,
    @InjectRepository(BloodRequest)
    private readonly bloodRequestRepository: Repository<BloodRequest>,
  ) {}

  async create(createDto: CreateRequestNoteDto): Promise<RequestNote> {
    const bloodRequest = await this.bloodRequestRepository.findOne({
      where: { id: createDto.bloodRequestId },
    });
    if (!bloodRequest) {
      throw new NotFoundException(`Blood request with ID ${createDto.bloodRequestId} not found`);
    }

    const requestNote = this.requestNoteRepository.create({
      ...createDto,
      requestId: createDto.bloodRequestId,
    });
    return await this.requestNoteRepository.save(requestNote);
  }

  async findAll(filterDto: FilterRequestNoteDto): Promise<PaginationResult<RequestNote>> {
    const { page, limit, bloodRequestId } = filterDto;
    const queryBuilder = this.requestNoteRepository
      .createQueryBuilder('note')
      .leftJoinAndSelect('note.request', 'request');

    if (bloodRequestId) {
      queryBuilder.andWhere('note.requestId = :bloodRequestId', { bloodRequestId });
    }

    queryBuilder.orderBy('note.createdAt', 'DESC');

    return await paginate<RequestNote>(queryBuilder, { page, limit });
  }

  async findOne(id: number): Promise<RequestNote> {
    const requestNote = await this.requestNoteRepository.findOne({
      where: { id },
      relations: { request: true },
    });
    if (!requestNote) {
      throw new NotFoundException(`Request note with ID ${id} not found`);
    }
    return requestNote;
  }

  async update(id: number, updateDto: UpdateRequestNoteDto): Promise<RequestNote> {
    const requestNote = await this.findOne(id);

    if (updateDto.bloodRequestId) {
      const bloodRequest = await this.bloodRequestRepository.findOne({
        where: { id: updateDto.bloodRequestId },
      });
      if (!bloodRequest) {
        throw new NotFoundException(`Blood request with ID ${updateDto.bloodRequestId} not found`);
      }
      requestNote.requestId = updateDto.bloodRequestId;
    }

    Object.assign(requestNote, updateDto);
    return await this.requestNoteRepository.save(requestNote);
  }

  async remove(id: number): Promise<void> {
    const requestNote = await this.findOne(id);
    await this.requestNoteRepository.remove(requestNote);
  }
}