import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { HospitalStaff } from './hospital-staff.entity';

@Entity('hospitals')
export class Hospital {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar' })
  name!: string;

  @Column({ type: 'varchar' })
  address!: string;

  @Column({ type: 'varchar' })
  city!: string;

  @Column({ type: 'varchar' })
  phone!: string;

  @Column({ type: 'varchar', unique: true, name: 'license_no' })
  licenseNo!: string;

  @Column({ type: 'boolean', default: false, name: 'is_verified' })
  isVerified!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @OneToMany(() => HospitalStaff, (staff) => staff.hospital)
  staff!: HospitalStaff[];
}