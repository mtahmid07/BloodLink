import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { HospitalStaff, Role, StaffStatus, User } from '../db/index.js';

@Injectable()
export class TempJwtStrategy extends PassportStrategy(Strategy, 'temp-jwt') {
  constructor(
    config: ConfigService,
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
    @InjectRepository(HospitalStaff)
    private readonly staffRepo: Repository<HospitalStaff>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get<string>('JWT_SECRET') ?? '',
      ignoreExpiration: false,
    });
  }

  async validate(payload: { sub: number; role: Role }) {
    const user = await this.usersRepo.findOne({ where: { id: payload.sub } });
    if (!user) {
      throw new UnauthorizedException();
    }
    if (!user.isActive) {
      throw new ForbiddenException('Account is inactive');
    }

    let hospitalId: number | undefined;
    if (user.role === Role.HOSPITAL_STAFF) {
      const staff = await this.staffRepo.findOne({
        where: { userId: user.id },
      });
      if (!staff || staff.status !== StaffStatus.ACTIVE) {
        throw new ForbiddenException('Staff access is not active');
      }
      hospitalId = staff.hospitalId;
    }

    return { id: user.id, email: user.email, role: user.role, hospitalId };
  }
}