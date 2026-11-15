import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('blood_requests')
export class BloodRequest {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  bloodGroup!: string;

  @Column()
  unitsRequired!: number;

  @Column({ default: 'PENDING' })
  status!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}