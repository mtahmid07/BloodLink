import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { Role } from '../../db/index.js';

export interface HospitalActor {
  role: Role;
  hospitalId?: number;
}

export function assertHospitalAccess(
  actor: HospitalActor,
  hospitalId?: number,
): number {
  if (actor.role === Role.ADMIN) {
    if (hospitalId === undefined) {
      throw new BadRequestException('hospitalId is required');
    }
    return hospitalId;
  }

  if (
    actor.role === Role.HOSPITAL_STAFF &&
    actor.hospitalId !== undefined &&
    (hospitalId === undefined || hospitalId === actor.hospitalId)
  ) {
    return actor.hospitalId;
  }

  throw new ForbiddenException('You can only manage your own hospital');
}
