import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum ReportReason {
  FAKE_REQUEST = 'FAKE_REQUEST',
  HARASSMENT = 'HARASSMENT',
  SPAM = 'SPAM',
  FALSE_INFORMATION = 'FALSE_INFORMATION',
  OTHER = 'OTHER',
}

export enum ReportStatus {
  OPEN = 'OPEN',
  UNDER_REVIEW = 'UNDER_REVIEW',
  ACTION_TAKEN = 'ACTION_TAKEN',
  DISMISSED = 'DISMISSED',
}

@Entity('abuse_reports')
export class AbuseReport {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'reporter_id' })
  reporterId!: number;

  @ManyToOne(() => User, (user) => user.filedReports, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'reporter_id' })
  reporter!: User;

  @Column({ name: 'target_user_id' })
  targetUserId!: number;

  @ManyToOne(() => User, (user) => user.targetedReports, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'target_user_id' })
  targetUser!: User;

  @Column({ type: 'enum', enum: ReportReason })
  reason!: ReportReason;

  @Column({ type: 'varchar', length: 1000 })
  details!: string;

  @Column({ type: 'enum', enum: ReportStatus, default: ReportStatus.OPEN })
  status!: ReportStatus;

  @Column({ type: 'varchar', nullable: true, name: 'resolution_note' })
  resolutionNote?: string | null;

  @Column({ type: 'int', nullable: true, name: 'resolved_by' })
  resolvedBy?: number | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}