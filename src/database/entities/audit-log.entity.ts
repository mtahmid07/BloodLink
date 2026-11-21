import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from './user.entity.js';

@Entity('audit_logs')
@Index('idx_audit_logs_entity', ['entity', 'entityId'])
export class AuditLog {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'user_id', type: 'int', nullable: true }) userId: number | null;
  @ManyToOne(() => User, { nullable: true }) @JoinColumn({ name: 'user_id' }) user: Relation<User> | null;

  @Column({ length: 100 }) action: string;
  @Column({ length: 100 }) entity: string;
  @Column({ name: 'entity_id', type: 'int', nullable: true }) entityId: number | null;
  @Column({ name: 'old_values', type: 'jsonb', nullable: true }) oldValues: Record<string, unknown> | null;
  @Column({ name: 'new_values', type: 'jsonb', nullable: true }) newValues: Record<string, unknown> | null;
  @Column({ type: 'varchar', length: 64, nullable: true }) ip: string | null;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
}
