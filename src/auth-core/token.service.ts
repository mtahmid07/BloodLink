import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role } from '../db/index.js';

@Injectable()
export class TokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async sign(user: {
    id: number;
    role: Role;
  }): Promise<{ accessToken: string; expiresIn: string }> {
    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      role: user.role,
    });
    const expiresIn = this.config.get<string>('JWT_EXPIRES_IN') ?? '1h';
    return { accessToken, expiresIn };
  }
}
