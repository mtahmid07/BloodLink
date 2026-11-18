import type { EntityManager } from 'typeorm';
import { InventoryTransaction, LedgerType } from '../db/index.js';

export async function recordLedger(
  manager: EntityManager,
  inventoryId: number,
  type: LedgerType,
  units: number,
  reason: string,
  referenceType?: string,
  referenceId?: number,
): Promise<InventoryTransaction> {
  const row = manager.create(InventoryTransaction, {
    inventoryId,
    type,
    units,
    reason,
    referenceType: referenceType ?? null,
    referenceId: referenceId ?? null,
  });
  return manager.save(row);
}
