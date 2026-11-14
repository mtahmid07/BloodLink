import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { Hospital } from './hospital.entity';
import { User } from '../../users/entities/user.entity';

export enum StaffStatus {
  INVITED = 'INVITED',
  ACTIVE = 'ACTIVE',
  REVOKED = 'REVOKED',
}

@Entity('hospital_staff')
export class HospitalStaff {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'hospital_id' })
  hospitalId!: number;

  @ManyToOne(() => Hospital, (hospital) => hospital.staff, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'hospital_id' })
  hospital!: Hospital;

  @Column({ name: 'user_id', nullable: true, unique: true })
  userId?: number | null;

  @OneToOne(() => User, (user) => user.hospitalStaff, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'user_id' })
  user?: User | null;

  @Column({ type: 'varchar', unique: true, name: 'invite_code' })
  inviteCode!: string;

  @Column({ type: 'varchar' })
  designation!: string;

  @Column({ type: 'enum', enum: StaffStatus, default: StaffStatus.INVITED })
  status!: StaffStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}