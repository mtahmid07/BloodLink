import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { User } from '../db/index.js';

// Teacher's JwtStrategy hard-coded the secret and trusted the token.
// Here the secret comes from .env, and we re-check the user in the DB on every
// request, so a deactivated account stops working immediately.
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService, @InjectRepository(User) private readonly users: Repository<User>) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get<string>('JWT_SECRET')!,
      ignoreExpiration: false,
    });
  }

  async validate(payload: { sub: number; role: string }) {
    const user = await this.users.findOne({ where: { id: payload.sub } });
    if (!user) throw new UnauthorizedException();
    if (!user.isActive) throw new ForbiddenException('Account is inactive');
    // TODO (Member 2 owns hospital staff): add hospitalId here for HOSPITAL_STAFF users.
    return { id: user.id, email: user.email, role: user.role };
  }
}
