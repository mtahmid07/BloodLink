import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from './user.entity.js';
import { BloodGroup } from './enums/index.js';

@Entity('donor_profiles')
export class DonorProfile {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'user_id', unique: true }) userId: number; // one profile per user
  @OneToOne(() => User, { nullable: false }) @JoinColumn({ name: 'user_id' }) user: Relation<User>;

  @Column({ name: 'blood_group', type: 'enum', enum: BloodGroup, enumName: 'blood_group_enum' }) bloodGroup: BloodGroup;
  @Column({ name: 'date_of_birth', type: 'date' }) dateOfBirth: Date;
  @Column({ name: 'weight_kg', type: 'numeric', precision: 5, scale: 2 }) weightKg: number;
  @Column({ type: 'varchar', length: 20, nullable: true }) gender: string | null;
  @Column({ length: 100 }) city: string;
  @Column({ type: 'varchar', length: 100, nullable: true }) area: string | null;
  @Column({ name: 'is_available', default: true }) isAvailable: boolean;
  @Column({ name: 'last_donation_date', type: 'date', nullable: true }) lastDonationDate: Date | null;
}
