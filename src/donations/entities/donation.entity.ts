import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('donations')
export class Donation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  donorId!: number;

  @Column()
  unitsDonated!: number;

  @CreateDateColumn()
  donationDate!: Date;
}