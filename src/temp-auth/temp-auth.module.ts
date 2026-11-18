import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HospitalStaff, User } from '../db/index.js';
import { TempJwtStrategy } from './temp-jwt.strategy.js';

@Module({
  imports: [TypeOrmModule.forFeature([User, HospitalStaff])],
  providers: [TempJwtStrategy],
})
export class TempAuthModule {}