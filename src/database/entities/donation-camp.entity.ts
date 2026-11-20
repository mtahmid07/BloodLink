import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { Hospital } from './hospital.entity.js';
import { User } from './user.entity.js';
import { CampStatus } from './enums/index.js';

@Entity('donation_camps')
@Check('chk_camp_capacity', '"capacity" > 0')
@Check('chk_camp_registered', '"registered_count" BETWEEN 0 AND "capacity"')
export class DonationCamp {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'hospital_id' }) hospitalId: number;
  @ManyToOne(() => Hospital, { nullable: false }) @JoinColumn({ name: 'hospital_id' }) hospital: Relation<Hospital>;

  @Column({ length: 150 }) title: string;
  @Column({ length: 255 }) venue: string;
  @Column({ length: 100 }) city: string;
  @Column({ name: 'camp_date', type: 'timestamptz' }) campDate: Date;
  @Column() capacity: number;
  @Column({ name: 'registered_count', default: 0 }) registeredCount: number;
  @Column({ type: 'enum', enum: CampStatus, enumName: 'camp_status_enum', default: CampStatus.OPEN }) status: CampStatus;

  @Column({ name: 'created_by' }) createdById: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'created_by' }) createdBy: Relation<User>;
}
