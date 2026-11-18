import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('hospitals')
export class Hospital {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 150 }) name: string;
  @Column({ length: 255 }) address: string;
  @Column({ length: 100 }) city: string;
  @Column({ length: 20 }) phone: string;
  @Column({ name: 'license_no', unique: true, length: 100 }) licenseNo: string;
  @Column({ name: 'is_verified', default: false }) isVerified: boolean;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
}
