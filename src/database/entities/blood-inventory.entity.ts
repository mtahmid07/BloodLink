import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { Relation } from 'typeorm';
import { Hospital } from './hospital.entity.js';
import { BloodGroup, ComponentType } from './enums/index.js';

@Entity('blood_inventory')
@Unique('uq_inventory', ['hospitalId', 'bloodGroup', 'componentType'])
@Check('chk_units_available', '"units_available" >= 0')
export class BloodInventory {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'hospital_id' }) hospitalId: number;
  @ManyToOne(() => Hospital, { nullable: false }) @JoinColumn({ name: 'hospital_id' }) hospital: Relation<Hospital>;

  @Column({ name: 'blood_group', type: 'enum', enum: BloodGroup, enumName: 'blood_group_enum' }) bloodGroup: BloodGroup;
  @Column({ name: 'component_type', type: 'enum', enum: ComponentType, enumName: 'component_type_enum' }) componentType: ComponentType;
  @Column({ name: 'units_available', default: 0 }) unitsAvailable: number;
}
