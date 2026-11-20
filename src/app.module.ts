import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthCoreModule } from './auth-core/auth-core.module.js';
import { ALL_ENTITIES } from './db/index.js';
import { InventoryModule } from './inventory/inventory.module.js';
import { ConfigModule } from '@nestjs/config';
import { StaffAuthModule } from './staff-auth/staff-auth.module.js';
import { TempAuthModule } from './temp-auth/temp-auth.module.js';
import { InventoryThresholdsModule } from './inventory-thresholds/inventory-thresholds.module.js';
import { DonationCampsModule } from './donation-camps/donation-camps.module.js';
import { DonationsModule } from './donations/donations.module.js';
import { InventoryTransactionsModule } from './inventory-transactions/inventory-transactions.module.js';
import { RequestFulfilmentModule } from './request-fulfilment/request-fulfilment.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      entities: ALL_ENTITIES,
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'admin',
      database: 'bloodlink',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthCoreModule,
    InventoryModule,
    InventoryThresholdsModule,
    DonationCampsModule,
    DonationsModule,
    InventoryTransactionsModule,
    RequestFulfilmentModule,
    StaffAuthModule,
    TempAuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
