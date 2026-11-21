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

@Entity('request_reviews')
export class RequestReview {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 5, description: 'Rating from 1 to 5' })
  @Column({ type: 'int' })
  rating: number;

  @ApiPropertyOptional({ example: 'Very fast response and helpful coordination!' })
  @Column({ type: 'text', nullable: true })
  comment: string;

  @ApiPropertyOptional({ example: 'Sarah Ahmed' })
  @Column({ type: 'varchar', length: 100, nullable: true })
  reviewerName: string;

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