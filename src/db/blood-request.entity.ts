import { Check, Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from './user.entity.js';
import { Patient } from './patient.entity.js';
import { Hospital } from './hospital.entity.js';
import { BloodGroup, ComponentType, RequestStatus, Urgency } from './enums/index.js';

// No duplicate LIVE request for the same patient / hospital / group / component.
@Entity('blood_requests')
@Index('uq_blood_requests_live', ['patientId', 'hospitalId', 'bloodGroup', 'componentType'],
  { unique: true, where: `"status" IN ('PENDING_VERIFICATION','OPEN','MATCHED')` })
@Check('chk_units_needed', '"units_needed" > 0')
export class BloodRequest {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'requester_id' }) requesterId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'requester_id' }) requester: Relation<User>;

  @Column({ name: 'patient_id' }) patientId: number;
  @ManyToOne(() => Patient, { nullable: false }) @JoinColumn({ name: 'patient_id' }) patient: Relation<Patient>;

  @Column({ name: 'hospital_id' }) hospitalId: number;
  @ManyToOne(() => Hospital, { nullable: false }) @JoinColumn({ name: 'hospital_id' }) hospital: Relation<Hospital>;

  @Column({ name: 'blood_group', type: 'enum', enum: BloodGroup, enumName: 'blood_group_enum' }) bloodGroup: BloodGroup;
  @Column({ name: 'component_type', type: 'enum', enum: ComponentType, enumName: 'component_type_enum' }) componentType: ComponentType;
  @Column({ name: 'units_needed' }) unitsNeeded: number;
  @Column({ type: 'enum', enum: Urgency, enumName: 'urgency_enum', default: Urgency.NORMAL }) urgency: Urgency;
  @Column({ type: 'enum', enum: RequestStatus, enumName: 'request_status_enum', default: RequestStatus.PENDING_VERIFICATION }) status: RequestStatus;
  @Column({ name: 'needed_by', type: 'timestamptz' }) neededBy: Date;
  @Column({ type: 'text', nullable: true }) note: string | null;

  @Column({ name: 'verified_by', type: 'int', nullable: true }) verifiedById: number | null;
  @ManyToOne(() => User, { nullable: true }) @JoinColumn({ name: 'verified_by' }) verifiedBy: Relation<User> | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt: Date;
}
