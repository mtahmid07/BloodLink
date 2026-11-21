import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('patients')
export class Patient {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'John Doe' })
  @Column({ type: 'varchar', length: 100 })
  name: string;

  @ApiProperty({ example: 'A+' })
  @Column({ type: 'varchar', length: 5 })
  bloodGroup: string;

  @ApiProperty({ example: 'Dhaka, Bangladesh' })
  @Column({ type: 'varchar', length: 255 })
  address: string;

  @ApiProperty({ example: '+8801712345678' })
  @Column({ type: 'varchar', length: 20 })
  contactNumber: string;

  @ApiPropertyOptional({ example: 'Diabetic patient, needs careful handling.' })
  @Column({ type: 'text', nullable: true })
  medicalHistory: string;

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt: Date;
}