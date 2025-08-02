import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { OracleHistoryResponse, OracleClosestResponse } from './types';

@Injectable()
export class OracleService {
  private readonly baseUrl = 'https://indexer.cauldron.quest/oracle';

  constructor(private readonly httpService: HttpService) {}

  async getOracleHistory(
    token: string,
    start?: number,
    end?: number,
    stepsize?: number,
  ): Promise<OracleHistoryResponse> {
    const url = `${this.baseUrl}/delphi/${token}/history`;
    const params: any = {};
    if (start) params.start = start;
    if (end) params.end = end;
    if (stepsize) params.stepsize = stepsize;
    const { data } = await firstValueFrom(
      this.httpService.get(url, { params }),
    );
    return data;
  }

  async getClosestOraclePrice(
    tokenId: string,
    timestamp: number,
  ): Promise<OracleClosestResponse> {
    const url = `${this.baseUrl}/delphi/closest`;
    const params = { token_id: tokenId, timestamp };
    const { data } = await firstValueFrom(
      this.httpService.get(url, { params }),
    );
    return data;
  }
}
