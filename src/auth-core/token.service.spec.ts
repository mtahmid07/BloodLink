import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { TokenService } from './token.service.js';
import { Role } from '../db/index.js';

describe('TokenService', () => {
  let service: TokenService;
  let signedPayload: unknown;

  beforeEach(async () => {
    const jwtMock = {
      signAsync: async (payload: unknown) => {
        signedPayload = payload;
        return 'fake.jwt.token';
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TokenService,
        { provide: JwtService, useValue: jwtMock },
        { provide: ConfigService, useValue: { get: () => '1h' } },
      ],
    }).compile();

    service = module.get<TokenService>(TokenService);
  });

  it('should sign a token with sub and role in the payload', async () => {
    await service.sign({ id: 5, role: Role.HOSPITAL_STAFF });
    expect(signedPayload).toEqual({ sub: 5, role: Role.HOSPITAL_STAFF });
  });

  it('should return the access token and its expiry', async () => {
    const result = await service.sign({ id: 5, role: Role.HOSPITAL_STAFF });
    expect(result).toEqual({ accessToken: 'fake.jwt.token', expiresIn: '1h' });
  });
});
