import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BloodRequest } from './blood-request.entity.js';
import { User } from './user.entity.js';

@Entity('request_notes')
export class RequestNote {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'request_id' }) requestId: number;
  @ManyToOne(() => BloodRequest, { nullable: false }) @JoinColumn({ name: 'request_id' }) request: Relation<BloodRequest>;

  @Column({ name: 'author_id' }) authorId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'author_id' }) author: Relation<User>;

  @Column({ type: 'text' }) message: string;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt: Date;
}
