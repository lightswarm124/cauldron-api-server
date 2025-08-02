import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { BCMRData } from './types';

@Injectable()
export class BcmrService {
  private readonly baseUrl = 'https://indexer.cauldron.quest/bcmr';

  constructor(private readonly httpService: HttpService) {}

  async getTokenBCMR(category: string): Promise<BCMRData> {
    const url = `${this.baseUrl}/token/${category}`;
    const { data } = await firstValueFrom(this.httpService.get(url));
    return data;
  }

  async getAllTokenBCMR(category: string): Promise<BCMRData[]> {
    const url = `${this.baseUrl}/token/${category}/all`;
    const { data } = await firstValueFrom(this.httpService.get(url));
    return data;
  }
}
