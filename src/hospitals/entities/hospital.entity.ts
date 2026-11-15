import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { HospitalStaff } from './hospital-staff.entity'; 

@Entity('hospitals')
export class Hospital {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  city!: string;

  @Column()
  address!: string;

  @Column()
  phone!: string;

  @Column()
  license_no!: string;


  @OneToMany(() => HospitalStaff, (staff) => staff.hospital)
  staff!: HospitalStaff[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}