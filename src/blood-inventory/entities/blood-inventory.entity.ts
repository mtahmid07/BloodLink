import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity('blood_inventory')
export class BloodInventory {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  bloodGroup!: string;

  @Column()
  unitsAvailable!: number;

  @UpdateDateColumn()
  updatedAt!: Date;
}