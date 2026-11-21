import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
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
import { InventoryTransactionsService } from './inventory-transactions.service.js';
import { QueryLedgerDto } from './dtos/query-ledger.dto.js';

@Controller('inventory-transactions')
@UseGuards(TempJwtGuard, TempRolesGuard)
@TempRoles(Role.HOSPITAL_STAFF, Role.ADMIN)
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class InventoryTransactionsController {
  constructor(private readonly ledgerService: InventoryTransactionsService) {}

  @Get()
  findAll(@Query() q: QueryLedgerDto, @Req() req: Request) {
    return this.ledgerService.findAll(actorOf(req), q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    return this.ledgerService.findOne(id, actorOf(req));
  }
}
