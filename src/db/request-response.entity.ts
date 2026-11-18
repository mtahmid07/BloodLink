import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { Relation } from 'typeorm';
import { BloodRequest } from './blood-request.entity.js';
import { User } from './user.entity.js';
import { ResponseStatus } from './enums/index.js';

// Many-to-many: donor <-> blood request
@Entity('request_responses')
@Unique('uq_response', ['requestId', 'donorId'])
export class RequestResponse {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'request_id' }) requestId: number;
  @ManyToOne(() => BloodRequest, { nullable: false }) @JoinColumn({ name: 'request_id' }) request: Relation<BloodRequest>;

  @Column({ name: 'donor_id' }) donorId: number;
  @ManyToOne(() => User, { nullable: false }) @JoinColumn({ name: 'donor_id' }) donor: Relation<User>;

  @Column({ type: 'enum', enum: ResponseStatus, enumName: 'response_status_enum', default: ResponseStatus.PENDING }) status: ResponseStatus;
  @Column({ type: 'text', nullable: true }) note: string | null;
  @Column({ type: 'timestamptz', nullable: true }) eta: Date | null;
  @Column({ name: 'responded_at', type: 'timestamptz', default: () => 'now()' }) respondedAt: Date;
}
