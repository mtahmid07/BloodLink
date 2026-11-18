import {
  Body,
  Controller,
  HttpCode,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { StaffAuthService } from './staff-auth.service.js';
import { StaffRegisterDto } from './dtos/staff-register.dto.js';
import { StaffLoginDto } from './dtos/staff-login.dto.js';

@Controller('auth')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class StaffAuthController {
  constructor(private readonly staffAuthService: StaffAuthService) {}

  @Post('staff/register')
  register(@Body() dto: StaffRegisterDto) {
    return this.staffAuthService.register(dto);
  }

  @Post('staff/login')
  @HttpCode(200)
  login(@Body() dto: StaffLoginDto) {
    return this.staffAuthService.login(dto);
  }
}