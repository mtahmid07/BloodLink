import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../db/index.js';

@Injectable()
export class PasswordService {
  constructor(private readonly config: ConfigService) {}

  hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, Number(this.config.get('BCRYPT_ROUNDS') ?? 10));
  }
  compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}

@Injectable()
export class TokenService {
  constructor(private readonly jwt: JwtService) {}

  sign(user: User) {
    return { accessToken: this.jwt.sign({ sub: user.id, role: user.role }) };
  }
}