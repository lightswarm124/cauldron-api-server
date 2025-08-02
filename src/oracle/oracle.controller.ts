import { Controller, Get, Param, Query } from '@nestjs/common';
import { OracleService } from './oracle.service';
import { OracleHistoryResponse, OracleClosestResponse } from './types';

@Controller('oracle')
export class OracleController {
  constructor(private readonly oracleService: OracleService) {}

  @Get('delphi/:token/history')
  async getOracleHistory(
    @Param('token') token: string,
    @Query('start') start?: number,
    @Query('end') end?: number,
    @Query('stepsize') stepsize?: number,
  ): Promise<OracleHistoryResponse> {
    return this.oracleService.getOracleHistory(token, start, end, stepsize);
  }

  @Get('delphi/closest')
  async getClosestOraclePrice(
    @Query('token_id') tokenId: string,
    @Query('timestamp') timestamp: number,
  ): Promise<OracleClosestResponse> {
    return this.oracleService.getClosestOraclePrice(tokenId, timestamp);
  }
}
