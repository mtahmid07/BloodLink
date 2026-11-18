import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthCoreModule } from './auth-core/auth-core.module.js';
import { ALL_ENTITIES } from './db/index.js';
import { InventoryModule } from './inventory/inventory.module.js';

@Module({
  imports: [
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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
