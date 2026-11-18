import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from './user.entity.js';

@Entity('patients')
export class Patient {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'requester_id' }) requesterId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'requester_id' }) requester: Relation<User>;

  @Column({ length: 100 }) name: string;
  @Column({ type: 'int', nullable: true }) age: number | null;
  @Column({ type: 'varchar', length: 20, nullable: true }) gender: string | null;
  @Column({ type: 'varchar', length: 50, nullable: true }) ward: string | null;
  @Column({ type: 'varchar', length: 50, nullable: true }) bed: string | null;
  @Column({ type: 'text', nullable: true }) note: string | null;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt: Date;
}
