// src/misc/misc.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { MiscService } from './misc.service';

@Controller('misc')
export class MiscController {
  constructor(private readonly miscService: MiscService) {}

  @Get('tx/latest')
  async getLatestTxs(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
    @Query('token') token?: string,
  ): Promise<any> {
    return this.miscService.getLatestTxs(limit, offset, token);
  }

  @Get('user/unique_addresses')
  async getUniqueAddresses(): Promise<any> {
    return this.miscService.getUniqueAddresses();
  }
}
