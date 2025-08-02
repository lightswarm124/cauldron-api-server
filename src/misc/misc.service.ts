// src/misc/misc.service.ts
import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class MiscService {
  private readonly baseUrl = 'https://indexer.cauldron.quest';

  constructor(private readonly httpService: HttpService) {}

  async getLatestTxs(
    limit?: number,
    offset?: number,
    token?: string,
  ): Promise<any> {
    const url = `${this.baseUrl}/tx/latest`;
    const params: any = {};

    // Apply defaults and constraints similar to Rust code
    params.limit = limit !== undefined ? Math.min(limit, 10000) : 100;
    params.offset = offset || 0;

    if (token) {
      // Validate token (simplified; in Rust, it uses TokenID::from_hex)
      if (!/^[0-9a-fA-F]{64}$/.test(token)) {
        // Basic hex validation for 32 bytes
        throw new BadRequestException('Invalid token ID');
      }
      params.token = token;
    }

    try {
      const { data } = await firstValueFrom(
        this.httpService.get(url, { params }),
      );
      return data;
    } catch (error) {
      throw new InternalServerErrorException(
        'Failed to fetch latest transactions',
      );
    }
  }

  async getUniqueAddresses(): Promise<any> {
    const url = `${this.baseUrl}/user/unique_addresses`;

    try {
      const { data } = await firstValueFrom(this.httpService.get(url));
      return data;
    } catch (error) {
      throw new InternalServerErrorException(
        'Failed to fetch unique addresses',
      );
    }
  }
}
