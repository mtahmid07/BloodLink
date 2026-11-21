import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, OneToOne } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Role } from '../../common/enums/role.enum';
import { HospitalStaff } from '../../hospitals/entities/hospital-staff.entity';
import { AbuseReport } from '../../abuse-reports/entities/abuse-report.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar' })
  name!: string;

  @Column({ type: 'varchar', unique: true })
  email!: string;

  @Column({ type: 'varchar', unique: true })
  phone!: string;

  @Column({ type: 'varchar', select: false, name: 'password_hash' })
  @Exclude()
  passwordHash!: string;

  @Column({ type: 'enum', enum: Role, default: Role.REQUESTER })
  role!: Role;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @OneToOne(() => HospitalStaff, (staff) => staff.user)
  hospitalStaff?: HospitalStaff;

  @OneToMany(() => AbuseReport, (report) => report.reporter)
  filedReports!: AbuseReport[];

  @OneToMany(() => AbuseReport, (report) => report.targetUser)
  targetedReports!: AbuseReport[];
}