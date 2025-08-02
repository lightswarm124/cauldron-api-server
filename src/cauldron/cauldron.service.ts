import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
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

@Injectable()
export class CauldronService {
  private readonly baseUrl = 'https://indexer.cauldron.quest/cauldron';

  constructor(private readonly httpService: HttpService) {}

  async getContractCount(token?: string): Promise<ContractCount> {
    let url = `${this.baseUrl}/contract/count`;
    if (token) {
      url += `/${token}`;
    }
    const { data } = await firstValueFrom(this.httpService.get(url));
    return data;
  }

  async getActivePools(
    token?: string,
    pkh?: string,
  ): Promise<ActivePoolsResponse> {
    const params = {
      ...(token && { token }),
      ...(pkh && { pkh }),
    };
    const { data } = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/pool/active`, { params }),
    );
    return data;
  }

  async getAggregatedApy(
    token?: string,
    pkh?: string,
    start?: number,
    end?: number,
  ): Promise<AggregatedApyResponse> {
    const params = {
      ...(token && { token }),
      ...(pkh && { pkh }),
      ...(start && { start: start.toString() }),
      ...(end && { end: end.toString() }),
    };
    const { data } = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/pool/aggregated_apy`, { params }),
    );
    return data;
  }

  async getCurrentPrice(token: string): Promise<CurrentPrice> {
    const url = `${this.baseUrl}/price/${token}/current`;
    const { data } = await firstValueFrom(this.httpService.get(url));
    return data;
  }

  async getTotalValueLocked(time?: number): Promise<TotalValueLocked> {
    const url = `${this.baseUrl}/valuelocked`;
    const params = time ? { time: time.toString() } : {};
    const { data } = await firstValueFrom(
      this.httpService.get(url, { params }),
    );
    return data;
  }

  async getTokenValueLocked(
    token: string,
    time?: number,
  ): Promise<TokenValueLocked> {
    const url = `${this.baseUrl}/valuelocked/${token}`;
    const params = time ? { time: time.toString() } : {};
    const { data } = await firstValueFrom(
      this.httpService.get(url, { params }),
    );
    return data;
  }

  async listTokensByVolume(): Promise<TokenListItem[]> {
    const url = `${this.baseUrl}/tokens/list_by_volume`;
    const { data } = await firstValueFrom(this.httpService.get(url));
    return data;
  }

  async searchTokensByVolume(
    searchQuery: string,
  ): Promise<SearchByVolumeResponse[]> {
    const url = `${this.baseUrl}/tokens/search_by_volume`;
    const params = { search_query: searchQuery };
    const { data } = await firstValueFrom(
      this.httpService.get(url, { params }),
    );
    return data;
  }

  async getCandlesticks(
    token: string,
    start?: number,
    end?: number,
    stepsize?: number,
  ): Promise<CandlesticksResponse> {
    const url = `${this.baseUrl}/price/${token}/candlesticks`;
    const params: any = {};
    if (start !== undefined) params.start = start;
    if (end !== undefined) params.end = end;
    if (stepsize !== undefined) params.stepsize = stepsize;

    const { data } = await firstValueFrom(
      this.httpService.get<CandlesticksResponse>(url, { params }),
    );
    return data;
  }
}
