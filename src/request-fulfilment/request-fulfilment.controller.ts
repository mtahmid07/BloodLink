import {
  Body,
  Controller,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import type { Request } from 'express';
import { Role } from '../db/index.js';
import { actorOf } from '../common/utils/hospital-scope.js';
import { TempJwtGuard } from '../temp-auth/temp-jwt.guard.js';
import { TempRolesGuard } from '../temp-auth/temp-roles.guard.js';
import { TempRoles } from '../temp-auth/temp-roles.decorator.js';
import { RequestFulfilmentService } from './request-fulfilment.service.js';
import { RejectRequestDto } from './dtos/reject-request.dto.js';

@Controller('blood-requests')
@UseGuards(TempJwtGuard, TempRolesGuard)
@TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN)
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class RequestFulfilmentController {
  constructor(private readonly fulfilmentService: RequestFulfilmentService) {}

  @Patch(':id/verify')
  verify(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.fulfilmentService.verify(id, actorOf(req));
  }

  @Patch(':id/reject')
  reject(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RejectRequestDto,
    @Req() req: Request,
  ) {
    return this.fulfilmentService.reject(id, dto, actorOf(req));
  }

  @Post(':id/fulfil')
  @HttpCode(200)
  fulfil(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.fulfilmentService.fulfil(id, actorOf(req));
  }
}
