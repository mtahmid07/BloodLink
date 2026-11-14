import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthCoreModule } from './auth-core/auth-core.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
