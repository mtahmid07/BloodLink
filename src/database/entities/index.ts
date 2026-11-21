// One import for everything:  import { User, Role, ALL_ENTITIES } from '../db/index.js';
export * from './enums/index.js';
export * from './user.entity.js';
export * from './hospital.entity.js';
export * from './hospital-staff.entity.js';
export * from './abuse-report.entity.js';
export * from './audit-log.entity.js';
export * from './blood-inventory.entity.js';
export * from './inventory-threshold.entity.js';
export * from './donation-camp.entity.js';
export * from './donation.entity.js';
export * from './inventory-transaction.entity.js';
export * from './donor-profile.entity.js';
export * from './donor-location.entity.js';
export * from './request-response.entity.js';
export * from './camp-registration.entity.js';
export * from './patient.entity.js';
export * from './blood-request.entity.js';
export * from './request-note.entity.js';
export * from './request-review.entity.js';

import { User } from './user.entity.js';
import { Hospital } from './hospital.entity.js';
import { HospitalStaff } from './hospital-staff.entity.js';
import { AbuseReport } from './abuse-report.entity.js';
import { AuditLog } from './audit-log.entity.js';
import { BloodInventory } from './blood-inventory.entity.js';
import { InventoryThreshold } from './inventory-threshold.entity.js';
import { DonationCamp } from './donation-camp.entity.js';
import { Donation } from './donation.entity.js';
import { InventoryTransaction } from './inventory-transaction.entity.js';
import { DonorProfile } from './donor-profile.entity.js';
import { DonorLocation } from './donor-location.entity.js';
import { RequestResponse } from './request-response.entity.js';
import { CampRegistration } from './camp-registration.entity.js';
import { Patient } from './patient.entity.js';
import { BloodRequest } from './blood-request.entity.js';
import { RequestNote } from './request-note.entity.js';
import { RequestReview } from './request-review.entity.js';

// Use in TypeOrmModule.forRoot({ entities: ALL_ENTITIES, ... })
export const ALL_ENTITIES = [
  User, Hospital, HospitalStaff, AbuseReport, AuditLog,
  BloodInventory, InventoryThreshold, DonationCamp, Donation, InventoryTransaction,
  DonorProfile, DonorLocation, RequestResponse, CampRegistration,
  Patient, BloodRequest, RequestNote, RequestReview,
];
