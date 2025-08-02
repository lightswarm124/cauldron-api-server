import { Controller, Get, Param, Query } from '@nestjs/common';
import { GetActivePoolsDto } from './dto/get-active-pools.dto';
import { GetAggregatedApyDto } from './dto/get-aggregated-apy.dto';
import { GetCandlesticksDto } from './dto/get-candlesticks.dto';
import { CauldronService } from './cauldron.service';
import {
  ContractCount,
  ActivePoolsResponse,
  CurrentPrice,
  TotalValueLocked,
  TokenValueLocked,
  AggregatedApyResponse,
  TokenListItem,
  SearchByVolumeResponse,
  CandlesticksResponse,
} from './types';
import { GetSearchByVolumeDto } from './dto/get-search-by-volume.dto';

@Controller('cauldron')
export class CauldronController {
  constructor(private readonly cauldronService: CauldronService) {}

  @Get('contract/count')
  async getTotalContractCount(): Promise<ContractCount> {
    return this.cauldronService.getContractCount(undefined);
  }

  @Get('contract/count/:token')
  async getContractCountForToken(
    @Param('token') token: string,
  ): Promise<ContractCount> {
    return this.cauldronService.getContractCount(token);
  }

  @Get('pool/active')
  async getActivePools(
    @Query() query: GetActivePoolsDto,
  ): Promise<ActivePoolsResponse> {
    return this.cauldronService.getActivePools(query.token, query.pkh);
  }

  @Get('pool/aggregated_apy')
  async getAggregatedApy(
    @Query() query: GetAggregatedApyDto,
  ): Promise<AggregatedApyResponse> {
    return this.cauldronService.getAggregatedApy(
      query.token,
      query.pkh,
      query.start,
      query.end,
    );
  }

  @Get('price/:token/current')
  async getCurrentPrice(@Param('token') token: string): Promise<CurrentPrice> {
    return this.cauldronService.getCurrentPrice(token);
  }

  @Get('valuelocked')
  async getTotalValueLocked(
    @Query('time') time?: number,
  ): Promise<TotalValueLocked> {
    return this.cauldronService.getTotalValueLocked(time);
  }

  @Get('valuelocked/:token')
  async getTokenValueLocked(
    @Param('token') token: string,
    @Query('time') time?: number,
  ): Promise<TokenValueLocked> {
    return this.cauldronService.getTokenValueLocked(token, time);
  }

  @Get('tokens/list_by_volume')
  async listTokensByVolume(): Promise<TokenListItem[]> {
    return this.cauldronService.listTokensByVolume();
  }

  @Get('tokens/search_by_volume')
  async searchTokensByVolume(
    @Query() query: GetSearchByVolumeDto,
  ): Promise<SearchByVolumeResponse[]> {
    return this.cauldronService.searchTokensByVolume(query.search_query);
  }

  @Get('price/:token/candlesticks')
  async getCandlesticks(
    @Param('token') token: string,
    @Query() query: GetCandlesticksDto,
  ): Promise<CandlesticksResponse> {
    const { start, end, stepsize } = query;
    return this.cauldronService.getCandlesticks(token, start, end, stepsize);
  }
}
