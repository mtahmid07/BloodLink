import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { HospitalStaff, Role, StaffStatus, User } from '../db/index.js';
import { PasswordService } from '../auth-core/password.service.js';
import { TokenService } from '../auth-core/token.service.js';
import { StaffRegisterDto } from './dtos/staff-register.dto.js';
import { StaffLoginDto } from './dtos/staff-login.dto.js';
import { dbErrorCode } from '../common/utils/db-error.js';

@Injectable()
export class StaffAuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
    @InjectRepository(HospitalStaff)
    private readonly staffRepo: Repository<HospitalStaff>,
    private readonly dataSource: DataSource,
    private readonly config: ConfigService,
    private readonly passwordService: PasswordService,
    private readonly tokenService: TokenService,
  ) {}

  async register(dto: StaffRegisterDto) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const invite = await qr.manager.findOne(HospitalStaff, {
        where: { inviteCode: dto.inviteCode },
        lock: { mode: 'pessimistic_write' },
      });
      if (!invite || invite.status !== StaffStatus.INVITED) {
        throw new ConflictException('Invalid or already used invite code');
      }

      const ttlMs =
        Number(this.config.get('INVITE_TTL_HOURS') ?? 72) * 3600000;
      if (Date.now() - invite.createdAt.getTime() > ttlMs) {
        throw new ConflictException('Invite code has expired');
      }

      const user = await qr.manager.save(
        qr.manager.create(User, {
          name: dto.name,
          email: dto.email,
          phone: dto.phone,
          passwordHash: await this.passwordService.hash(dto.password),
          role: Role.HOSPITAL_STAFF,
        }),
      );

      invite.userId = user.id;
      invite.status = StaffStatus.ACTIVE;
      await qr.manager.save(invite);

      await qr.commitTransaction();
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        hospitalId: invite.hospitalId,
      };
    } catch (e) {
      await qr.rollbackTransaction();
      if (dbErrorCode(e) === '23505') {
        throw new ConflictException('Email or phone is already registered');
      }
      throw e;
    } finally {
      await qr.release();
    }
  }

  async login(dto: StaffLoginDto) {
    const user = await this.usersRepo
      .createQueryBuilder('u')
      .addSelect('u.passwordHash')
      .where('u.email = :email AND u.role = :role', {
        email: dto.email,
        role: Role.HOSPITAL_STAFF,
      })
      .getOne();

    if (
      !user ||
      !(await this.passwordService.compare(dto.password, user.passwordHash))
    ) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (!user.isActive) {
      throw new ForbiddenException('Account is inactive');
    }

    const staff = await this.staffRepo.findOne({ where: { userId: user.id } });
    if (!staff || staff.status !== StaffStatus.ACTIVE) {
      throw new ForbiddenException('Staff access is not active');
    }

    return this.tokenService.sign(user);
  }
}