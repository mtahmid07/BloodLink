import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from './user.entity.js';
import { Hospital } from './hospital.entity.js';
import { BloodRequest } from './blood-request.entity.js';
import { DonationCamp } from './donation-camp.entity.js';

@Entity('donations')
@Check('chk_donation_units', '"units" BETWEEN 1 AND 2')
export class Donation {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'donor_id' }) donorId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'donor_id' }) donor: Relation<User>;

  @Column({ name: 'hospital_id' }) hospitalId: number;
  @ManyToOne(() => Hospital, { nullable: false }) @JoinColumn({ name: 'hospital_id' }) hospital: Relation<Hospital>;

  @Column({ name: 'request_id', type: 'int', nullable: true }) requestId: number | null;
  @ManyToOne(() => BloodRequest, { nullable: true }) @JoinColumn({ name: 'request_id' }) request: Relation<BloodRequest> | null;

  @Column({ name: 'camp_id', type: 'int', nullable: true }) campId: number | null;
  @ManyToOne(() => DonationCamp, { nullable: true }) @JoinColumn({ name: 'camp_id' }) camp: Relation<DonationCamp> | null;

  @Column() units: number;
  @Column({ type: 'text', nullable: true }) notes: string | null;
  @Column({ name: 'donated_at', type: 'timestamptz', default: () => 'now()' }) donatedAt: Date;
}
