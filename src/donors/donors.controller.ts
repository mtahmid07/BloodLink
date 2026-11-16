import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { DonorsService } from './donors.service';

@Controller('donors')
export class DonorsController {
  constructor(private readonly donorsService: DonorsService) {}

  @Get(':userId/status')
  async getDonorStatus(@Param('userId', ParseIntPipe) userId: number) {
    return await this.donorsService.getDonorStatus(userId);
  }
}