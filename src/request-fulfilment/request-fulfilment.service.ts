import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { EntityManager } from 'typeorm';
import {
  BloodInventory,
  BloodRequest,
  Hospital,
  LedgerType,
  RequestNote,
  RequestStatus,
} from '../db/index.js';
import {
  assertHospitalAccess,
  type AuthActor,
} from '../common/utils/hospital-scope.js';
import { recordLedger } from '../inventory/ledger.helper.js';
import { RejectRequestDto } from './dtos/reject-request.dto.js';

@Injectable()
export class RequestFulfilmentService {
  constructor(private readonly dataSource: DataSource) {}

  async verify(id: number, actor: AuthActor) {
    return this.dataSource.transaction(async (manager) => {
      const request = await this.lockRequest(manager, id, actor);
      if (request.status !== RequestStatus.PENDING_VERIFICATION) {
        throw new ConflictException(`Request is already ${request.status}`);
      }
      const hospital = await manager.findOne(Hospital, {
        where: { id: request.hospitalId },
      });
      if (!hospital || !hospital.isVerified) {
        throw new ConflictException('Hospital is not verified');
      }
      request.status = RequestStatus.OPEN;
      request.verifiedById = actor.id;
      return manager.save(request);
    });
  }

  async reject(id: number, dto: RejectRequestDto, actor: AuthActor) {
    return this.dataSource.transaction(async (manager) => {
      const request = await this.lockRequest(manager, id, actor);
      if (request.status !== RequestStatus.PENDING_VERIFICATION) {
        throw new ConflictException(`Request is already ${request.status}`);
      }
      request.status = RequestStatus.CANCELLED;
      await manager.save(request);
      await manager.save(
        manager.create(RequestNote, {
          requestId: request.id,
          authorId: actor.id,
          message: dto.reason,
        }),
      );
      return request;
    });
  }

  // S2: fulfil a request from stock. Lock order: request first, then stock.
  async fulfil(id: number, actor: AuthActor) {
    return this.dataSource.transaction(async (manager) => {
      const request = await this.lockRequest(manager, id, actor);
      if (
        request.status !== RequestStatus.OPEN &&
        request.status !== RequestStatus.MATCHED
      ) {
        throw new ConflictException(
          `Request cannot be fulfilled while it is ${request.status}`,
        );
      }

      const inv = await manager.findOne(BloodInventory, {
        where: {
          hospitalId: request.hospitalId,
          bloodGroup: request.bloodGroup,
          componentType: request.componentType,
        },
        lock: { mode: 'pessimistic_write' },
      });
      const available = inv?.unitsAvailable ?? 0;
      if (!inv || available < request.unitsNeeded) {
        throw new ConflictException(
          `Insufficient stock: ${available} available, ${request.unitsNeeded} needed`,
        );
      }

      inv.unitsAvailable -= request.unitsNeeded;
      await manager.save(inv);
      await recordLedger(
        manager,
        inv.id,
        LedgerType.OUT,
        request.unitsNeeded,
        'FULFILMENT',
        'BLOOD_REQUEST',
        request.id,
      );

      request.status = RequestStatus.FULFILLED;
      return manager.save(request);
    });
  }

  private async lockRequest(
    manager: EntityManager,
    id: number,
    actor: AuthActor,
  ): Promise<BloodRequest> {
    const request = await manager.findOne(BloodRequest, {
      where: { id },
      lock: { mode: 'pessimistic_write' },
    });
    if (!request) {
      throw new NotFoundException('Request not found');
    }
    assertHospitalAccess(actor, request.hospitalId);
    return request;
  }
}
