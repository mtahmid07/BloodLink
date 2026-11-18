import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { Relation } from 'typeorm';
import { DonationCamp } from './donation-camp.entity.js';
import { User } from './user.entity.js';
import { RegistrationStatus } from './enums/index.js';

// Many-to-many: donor <-> donation camp
@Entity('camp_registrations')
@Unique('uq_camp_registration', ['campId', 'donorId'])
export class CampRegistration {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'camp_id' }) campId: number;
  @ManyToOne(() => DonationCamp, { nullable: false }) @JoinColumn({ name: 'camp_id' }) camp: Relation<DonationCamp>;

  @Column({ name: 'donor_id' }) donorId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'donor_id' }) donor: Relation<User>;

  @Column({ name: 'slot_time', type: 'timestamptz', nullable: true }) slotTime: Date | null;
  @Column({ type: 'text', nullable: true }) note: string | null;
  @Column({ type: 'enum', enum: RegistrationStatus, enumName: 'registration_status_enum', default: RegistrationStatus.REGISTERED }) status: RegistrationStatus;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
}
