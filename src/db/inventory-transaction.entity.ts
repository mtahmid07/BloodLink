import { Check, Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BloodInventory } from './blood-inventory.entity.js';
import { LedgerType } from './enums/index.js';

// Append-only stock ledger: never UPDATE or DELETE rows (schema.sql adds a trigger that enforces this).
@Entity('inventory_transactions')
@Check('"units" > 0')
export class InventoryTransaction {
  @PrimaryGeneratedColumn() id: number;

  @Column({ name: 'inventory_id' }) inventoryId: number;
  @ManyToOne(() => BloodInventory, { nullable: false }) @JoinColumn({ name: 'inventory_id' }) inventory: Relation<BloodInventory>;

  @Column({ type: 'enum', enum: LedgerType, enumName: 'ledger_type_enum' }) type: LedgerType;
  @Column() units: number;
  @Column({ length: 100 }) reason: string; // DONATION, FULFIL, VOID ...
  @Column({ name: 'reference_type', type: 'varchar', length: 50, nullable: true }) referenceType: string | null;
  @Column({ name: 'reference_id', type: 'int', nullable: true }) referenceId: number | null;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt: Date;
}
