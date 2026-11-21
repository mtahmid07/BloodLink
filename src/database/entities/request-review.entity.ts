import { Check, Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BloodRequest } from './blood-request.entity.js';
import { User } from './user.entity.js';

@Entity('request_reviews')
@Check('chk_rating', '"rating" BETWEEN 1 AND 5')
export class RequestReview {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'request_id', unique: true }) requestId: number; // 1:1 with request
  @OneToOne(() => BloodRequest, { nullable: false }) @JoinColumn({ name: 'request_id' }) request: Relation<BloodRequest>;

  @Column({ name: 'requester_id' }) requesterId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'requester_id' }) requester: Relation<User>;

  @Column() rating: number;
  @Column({ type: 'text', nullable: true }) comment: string | null;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
}
