import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { Hospital } from './hospital.entity.js';
import { User } from './user.entity.js';
import { StaffStatus } from './enums/index.js';

@Entity('hospital_staff')
export class HospitalStaff {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'hospital_id' }) hospitalId: number;
  @ManyToOne(() => Hospital, { nullable: false }) @JoinColumn({ name: 'hospital_id' }) hospital: Relation<Hospital>;

  // NULL until the staff member registers with the invite code
  @Column({ name: 'user_id', type: 'int', nullable: true, unique: true }) userId: number | null;
  @OneToOne(() => User, { nullable: true }) @JoinColumn({ name: 'user_id' }) user: Relation<User> | null;

  @Column({ name: 'invite_code', unique: true, length: 64 }) inviteCode: string;
  @Column({ type: 'varchar', length: 100, nullable: true }) designation: string | null;
  @Column({ type: 'enum', enum: StaffStatus, enumName: 'staff_status_enum', default: StaffStatus.INVITED }) status: StaffStatus;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
}
