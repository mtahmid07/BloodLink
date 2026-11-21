import * as bcrypt from 'bcrypt';
import type { DataSource, EntityManager } from 'typeorm';
import {
  BloodGroup,
  BloodInventory,
  ComponentType,
  Donation,
  DonationCamp,
  DonorProfile,
  Hospital,
  HospitalStaff,
  InventoryThreshold,
  LedgerType,
  Role,
  StaffStatus,
  User,
} from '../../db/index.js';
import { recordLedger } from '../../inventory/ledger.helper.js';

const DAY = 86400000;

async function addStock(
  manager: EntityManager,
  hospitalId: number,
  bloodGroup: BloodGroup,
  componentType: ComponentType,
  units: number,
  reason: string,
  referenceType: string,
  referenceId?: number,
): Promise<void> {
  let inv = await manager.findOne(BloodInventory, {
    where: { hospitalId, bloodGroup, componentType },
  });
  if (!inv) {
    inv = manager.create(BloodInventory, {
      hospitalId,
      bloodGroup,
      componentType,
      unitsAvailable: 0,
    });
  }
  inv.unitsAvailable += units;
  inv = await manager.save(inv);
  await recordLedger(
    manager,
    inv.id,
    LedgerType.IN,
    units,
    reason,
    referenceType,
    referenceId,
  );
}

export async function seedM2(dataSource: DataSource): Promise<void> {
  const already = await dataSource
    .getRepository(Hospital)
    .count({ where: { licenseNo: 'LIC-SEED-001' } });
  if (already > 0) {
    console.log('M2 seed already applied, skipping');
    return;
  }

  const passwordHash = await bcrypt.hash(
    'password123',
    Number(process.env.BCRYPT_SALT_ROUNDS ?? 10),
  );

  await dataSource.transaction(async (manager) => {
    const hospitals = await manager.save(Hospital, [
      {
        name: 'Dhaka Central Hospital',
        address: '10 Mirpur Road',
        city: 'Dhaka',
        phone: '01711000001',
        licenseNo: 'LIC-SEED-001',
        isVerified: true,
      },
      {
        name: 'Chattogram General Hospital',
        address: '5 Agrabad Road',
        city: 'Chattogram',
        phone: '01711000002',
        licenseNo: 'LIC-SEED-002',
        isVerified: true,
      },
    ]);

    const staffUsers: User[] = [];
    for (const [index, hospital] of hospitals.entries()) {
      const user = await manager.save(
        manager.create(User, {
          name: `Staff ${index + 1}`,
          email: `staff${index + 1}@bloodlink.test`,
          phone: `0172000000${index + 1}`,
          passwordHash,
          role: Role.HOSPITAL_STAFF,
        }),
      );
      await manager.save(
        manager.create(HospitalStaff, {
          hospitalId: hospital.id,
          userId: user.id,
          inviteCode: `SEED-INVITE-${index + 1}`,
          designation: 'Blood bank officer',
          status: StaffStatus.ACTIVE,
        }),
      );
      staffUsers.push(user);
    }

    const stock: [number, BloodGroup, ComponentType, number][] = [
      [0, BloodGroup.A_POS, ComponentType.RED_CELLS, 25],
      [0, BloodGroup.O_NEG, ComponentType.RED_CELLS, 3],
      [0, BloodGroup.B_POS, ComponentType.PLASMA, 12],
      [0, BloodGroup.AB_NEG, ComponentType.PLATELETS, 2],
      [0, BloodGroup.O_POS, ComponentType.WHOLE_BLOOD, 40],
      [1, BloodGroup.A_POS, ComponentType.RED_CELLS, 8],
      [1, BloodGroup.O_POS, ComponentType.RED_CELLS, 30],
      [1, BloodGroup.B_NEG, ComponentType.PLASMA, 1],
      [1, BloodGroup.A_NEG, ComponentType.WHOLE_BLOOD, 15],
    ];
    for (const [h, group, component, units] of stock) {
      await addStock(
        manager,
        hospitals[h].id,
        group,
        component,
        units,
        'INITIAL_STOCK',
        'INVENTORY',
      );
    }

    const thresholds: [number, BloodGroup, ComponentType, number][] = [
      [0, BloodGroup.A_POS, ComponentType.RED_CELLS, 10],
      [0, BloodGroup.O_NEG, ComponentType.RED_CELLS, 10],
      [0, BloodGroup.AB_NEG, ComponentType.PLATELETS, 5],
      [1, BloodGroup.A_POS, ComponentType.RED_CELLS, 10],
      [1, BloodGroup.B_NEG, ComponentType.PLASMA, 5],
    ];
    for (const [h, group, component, minUnits] of thresholds) {
      await manager.save(
        manager.create(InventoryThreshold, {
          hospitalId: hospitals[h].id,
          bloodGroup: group,
          componentType: component,
          minUnits,
        }),
      );
    }

    const donors = [
      {
        name: 'Seed Donor One',
        email: 'donor1@bloodlink.test',
        phone: '01730000001',
        group: BloodGroup.A_POS,
        dob: '1998-05-10',
        daysAgo: 120,
      },
      {
        name: 'Seed Donor Two',
        email: 'donor2@bloodlink.test',
        phone: '01730000002',
        group: BloodGroup.O_NEG,
        dob: '1995-03-02',
        daysAgo: 40,
      },
    ];
    for (const d of donors) {
      const user = await manager.save(
        manager.create(User, {
          name: d.name,
          email: d.email,
          phone: d.phone,
          passwordHash,
          role: Role.DONOR,
        }),
      );
      const donatedAt = new Date(Date.now() - d.daysAgo * DAY);
      await manager.save(
        manager.create(DonorProfile, {
          userId: user.id,
          bloodGroup: d.group,
          dateOfBirth: new Date(d.dob),
          weightKg: 70,
          city: 'Dhaka',
          isAvailable: true,
          lastDonationDate: donatedAt,
        }),
      );
      const donation = await manager.save(
        manager.create(Donation, {
          donorId: user.id,
          hospitalId: hospitals[0].id,
          units: 1,
          donatedAt,
        }),
      );
      await addStock(
        manager,
        hospitals[0].id,
        d.group,
        ComponentType.RED_CELLS,
        1,
        'DONATION',
        'DONATION',
        donation.id,
      );
    }

    await manager.save(DonationCamp, [
      {
        hospitalId: hospitals[0].id,
        title: 'Dhaka University Blood Drive',
        venue: 'TSC Auditorium',
        city: 'Dhaka',
        campDate: new Date('2027-01-15T10:00:00Z'),
        capacity: 50,
        createdById: staffUsers[0].id,
      },
      {
        hospitalId: hospitals[1].id,
        title: 'Chattogram Port Blood Camp',
        venue: 'Port Club',
        city: 'Chattogram',
        campDate: new Date('2027-02-10T09:00:00Z'),
        capacity: 30,
        createdById: staffUsers[1].id,
      },
    ]);
  });

  console.log('M2 seed applied');
}
