import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { DonorsModule } from './donors/donors.module.js';
import { ALL_ENTITIES } from './db/index.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'mahin',
      database: 'bloodlink',
      entities: ALL_ENTITIES,
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule,
    DonorsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
