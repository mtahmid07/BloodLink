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
import { BloodRequest } from '../../blood-requests/entities/blood-request.entity';

@Entity('request_notes')
export class RequestNote {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Donor verified and scheduled for morning donation.' })
  @Column({ type: 'text' })
  note: string;

  @ApiPropertyOptional({ example: 'Dr. Rahman' })
  @Column({ type: 'varchar', length: 100, nullable: true })
  addedBy: string;

  @ApiProperty({ example: 1 })
  @Column()
  bloodRequestId: number;

  @ManyToOne(() => BloodRequest, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bloodRequestId' })
  bloodRequest: BloodRequest;

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt: Date;
}
