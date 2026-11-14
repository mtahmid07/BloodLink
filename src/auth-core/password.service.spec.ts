import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { PasswordService } from './password.service.js';

describe('PasswordService', () => {
  let service: PasswordService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PasswordService,
        { provide: ConfigService, useValue: { get: () => '4' } },
      ],
    }).compile();

    service = module.get<PasswordService>(PasswordService);
  });

  it('should hash a password and not keep the plain text', async () => {
    const hash = await service.hash('secret123');
    expect(hash).not.toBe('secret123');
  });

  it('should return true for the correct password', async () => {
    const hash = await service.hash('secret123');
    expect(await service.compare('secret123', hash)).toBe(true);
  });

  it('should return false for a wrong password', async () => {
    const hash = await service.hash('secret123');
    expect(await service.compare('wrong', hash)).toBe(false);
  });
});
