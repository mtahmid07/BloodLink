import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AbuseReportsModule } from './abuse-reports/abuse-reports.module';
import { HospitalsModule } from './hospitals/hospitals.module';
import { DonorsModule } from './donors/donors.module';
import { BloodRequestsModule } from './blood-requests/blood-requests.module';
import { BloodInventoryModule } from './blood-inventory/blood-inventory.module'; 
import { User } from './users/entities/user.entity';
import { Hospital } from './hospitals/entities/hospital.entity';
import { HospitalStaff } from './hospitals/entities/hospital-staff.entity';
import { AbuseReport } from './abuse-reports/entities/abuse-report.entity';
import { Patient } from './patients/entities/patient.entity';
import { BloodRequest } from './blood-requests/entities/blood-request.entity';
import { BloodInventory } from './blood-inventory/entities/blood-inventory.entity';
import { Donation } from './donations/entities/donation.entity';
import { DonorProfile } from './donors/entities/donor-profile.entity';
import { AuditLog } from './audit-logs/entities/audit-log.entity';
import { AuditLogsModule } from './audit-logs/audit-logs.module';


import * as dotenv from 'dotenv';
dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'bloodlink',
      entities: [
        User,
        Hospital,
        HospitalStaff,
        AbuseReport,
        Patient,
        BloodRequest,
        BloodInventory, 
        Donation,
        DonorProfile,
        AuditLog,
      ],
      synchronize: false,
    }),
    AbuseReportsModule,
    HospitalsModule,
    DonorsModule,
    BloodRequestsModule,
    BloodInventoryModule, 
    AuditLogsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}