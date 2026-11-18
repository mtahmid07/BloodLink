import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { Relation } from 'typeorm';
import { DonorProfile } from './donor-profile.entity.js';

@Entity('donor_locations')
@Unique('uq_donor_location', ['donorProfileId', 'label'])
export class DonorLocation {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'donor_profile_id' }) donorProfileId: number;
  @ManyToOne(() => DonorProfile, { nullable: false }) @JoinColumn({ name: 'donor_profile_id' }) donorProfile: Relation<DonorProfile>;

  @Column({ length: 50 }) label: string;
  @Column({ length: 100 }) city: string;
  @Column({ type: 'varchar', length: 100, nullable: true }) area: string | null;
}
