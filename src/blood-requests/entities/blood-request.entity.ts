import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Patient } from '../../patients/entities/patient.entity';

export enum RequestUrgency {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  FULFILLED = 'FULFILLED',
  CANCELLED = 'CANCELLED',
}

@Entity('blood_requests')
export class BloodRequest {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'O+' })
  @Column({ type: 'varchar', length: 5 })
  bloodGroup: string;

  @ApiProperty({ example: 2 })
  @Column({ type: 'int', default: 1 })
  unitsRequired: number;

  @ApiProperty({ enum: RequestUrgency, example: RequestUrgency.HIGH })
  @Column({
    type: 'enum',
    enum: RequestUrgency,
    default: RequestUrgency.MEDIUM,
  })
  urgency: RequestUrgency;

  @ApiProperty({ enum: RequestStatus, example: RequestStatus.PENDING })
  @Column({
    type: 'enum',
    enum: RequestStatus,
    default: RequestStatus.PENDING,
  })
  status: RequestStatus;

  @ApiProperty({ example: 'Dhaka Medical College Hospital' })
  @Column({ type: 'varchar', length: 255 })
  hospitalName: string;

  @ApiProperty({ example: '2026-11-25T10:00:00Z' })
  @Column({ type: 'timestamp' })
  neededBy: Date;

  @ApiPropertyOptional({ example: 'Emergency surgery requirement' })
  @Column({ type: 'text', nullable: true })
  reason: string;

  @ApiProperty({ example: 1 })
  @Column()
  patientId: number;

  @ManyToOne(() => Patient, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'patientId' })
  patient: Patient;

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt: Date;
}