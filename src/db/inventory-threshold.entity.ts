import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { Relation } from 'typeorm';
import { Hospital } from './hospital.entity.js';
import { BloodGroup, ComponentType } from './enums/index.js';

@Entity('inventory_thresholds')
@Unique('uq_threshold', ['hospitalId', 'bloodGroup', 'componentType'])
@Check('chk_min_units', '"min_units" > 0')
export class InventoryThreshold {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'hospital_id' }) hospitalId: number;
  @ManyToOne(() => Hospital, { nullable: false }) @JoinColumn({ name: 'hospital_id' }) hospital: Relation<Hospital>;

  @Column({ name: 'blood_group', type: 'enum', enum: BloodGroup, enumName: 'blood_group_enum' }) bloodGroup: BloodGroup;
  @Column({ name: 'component_type', type: 'enum', enum: ComponentType, enumName: 'component_type_enum' }) componentType: ComponentType;
  @Column({ name: 'min_units' }) minUnits: number;
}
