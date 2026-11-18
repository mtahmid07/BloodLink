import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { Role } from '../../db/index.js';
import { assertHospitalAccess } from './hospital-scope.js';

describe('assertHospitalAccess', () => {
  it('lets an admin use the hospital id they send', () => {
    expect(assertHospitalAccess({ role: Role.ADMIN }, 3)).toBe(3);
  });

  it('rejects an admin who sends no hospital id', () => {
    expect(() => assertHospitalAccess({ role: Role.ADMIN })).toThrow(
      BadRequestException,
    );
  });

  it('gives staff their own hospital when none is sent', () => {
    const staff = { role: Role.HOSPITAL_STAFF, hospitalId: 7 };
    expect(assertHospitalAccess(staff)).toBe(7);
  });

  it('gives staff their own hospital when the same id is sent', () => {
    const staff = { role: Role.HOSPITAL_STAFF, hospitalId: 7 };
    expect(assertHospitalAccess(staff, 7)).toBe(7);
  });

  it('blocks staff from another hospital', () => {
    const staff = { role: Role.HOSPITAL_STAFF, hospitalId: 7 };
    expect(() => assertHospitalAccess(staff, 8)).toThrow(ForbiddenException);
  });

  it('blocks donors', () => {
    expect(() => assertHospitalAccess({ role: Role.DONOR }, 1)).toThrow(
      ForbiddenException,
    );
  });
});
