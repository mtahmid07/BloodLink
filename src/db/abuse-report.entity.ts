import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from './user.entity.js';
import { ReportReason, ReportStatus } from './enums/index.js';

// One ACTIVE report per (reporter, target): partial unique index; self-report blocked by CHECK.
@Entity('abuse_reports')
@Index('uq_abuse_reports_active', ['reporterId', 'targetUserId'], { unique: true, where: `"status" IN ('OPEN','UNDER_REVIEW')` })
export class AbuseReport {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'reporter_id' }) reporterId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'reporter_id' }) reporter: Relation<User>;

  @Column({ name: 'target_user_id' }) targetUserId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'target_user_id' }) targetUser: Relation<User>;

  @Column({ type: 'enum', enum: ReportReason, enumName: 'report_reason_enum' }) reason: ReportReason;
  @Column({ type: 'text', nullable: true }) details: string | null;
  @Column({ type: 'enum', enum: ReportStatus, enumName: 'report_status_enum', default: ReportStatus.OPEN }) status: ReportStatus;
  @Column({ name: 'resolution_note', type: 'text', nullable: true }) resolutionNote: string | null;

  @Column({ name: 'resolved_by', type: 'int', nullable: true }) resolvedById: number | null;
  @ManyToOne(() => User, { nullable: true }) @JoinColumn({ name: 'resolved_by' }) resolvedBy: Relation<User> | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt: Date;
}
