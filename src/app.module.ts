import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientsModule } from './patients/patients.module';
import { BloodRequestsModule } from './blood-requests/blood-requests.module';
import { RequestNotesModule } from './request-notes/request-notes.module';
import { RequestReviewsModule } from './request-reviews/request-reviews.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres', // অথবা তোমার প্রজেক্টের ডাটাবেজ টাইপ অনুযায়ী (mysql/sqlite ইত্যাদি)
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'bloodlink',
      autoLoadEntities: true,
      synchronize: true, // প্রোডাকশনে false রাখা ভালো
    }),
    PatientsModule,
    BloodRequestsModule,
    RequestNotesModule,
    RequestReviewsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}