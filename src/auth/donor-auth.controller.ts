import {
  Body, Controller, ForbiddenException, HttpCode, Post, UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, Role } from '../db/index.js';
import { PasswordService, TokenService } from './auth-core.js'; // Member 2's relay piece
import { Public } from './public.decorator.js';
import { DonorRegisterDto } from './dtos/donor-register.dto.js';
import { LoginDto } from './dtos/login.dto.js';

// Teacher's AuthController did: hash password -> save user; compare -> sign token.
// Same flow here, split across PasswordService / TokenService.
@Controller('auth')
export class DonorAuthController {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly passwords: PasswordService,
    private readonly tokens: TokenService,
  ) {}

  @Public() @Post('donor/register')
  async register(@Body() dto: DonorRegisterDto) {
    const user = this.users.create({
      name: dto.name, email: dto.email, phone: dto.phone,
      passwordHash: await this.passwords.hash(dto.password),
      role: Role.DONOR, // fixed here, never taken from the body
    });
    const saved = await this.users.save(user); // duplicate email/phone -> 23505 -> 409 via the filter
    return { id: saved.id, name: saved.name, email: saved.email, role: saved.role };
  }

  @Public() @Post('donor/login') @HttpCode(200)
  async login(@Body() dto: LoginDto) {
    const user = await this.users
      .createQueryBuilder('u').addSelect('u.passwordHash') // passwordHash is select:false
      .where('u.email = :email AND u.role = :role', { email: dto.email, role: Role.DONOR })
      .getOne();
    if (!user || !(await this.passwords.compare(dto.password, user.passwordHash)))
      throw new UnauthorizedException('Invalid credentials'); // same message for both cases
    if (!user.isActive) throw new ForbiddenException('Account is inactive');
    return this.tokens.sign(user);
  }
}
