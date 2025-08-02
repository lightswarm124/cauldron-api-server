import { Controller, Get, Param } from '@nestjs/common';
import { BcmrService } from './bcmr.service';
import { BCMRData } from './types';

@Controller('bcmr')
export class BcmrController {
  constructor(private readonly bcmrService: BcmrService) {}

  @Get('token/:category')
  async getTokenBCMR(@Param('category') category: string): Promise<BCMRData> {
    return this.bcmrService.getTokenBCMR(category);
  }

  @Get('token/:category/all')
  async getAllTokenBCMR(
    @Param('category') category: string,
  ): Promise<BCMRData[]> {
    return this.bcmrService.getAllTokenBCMR(category);
  }
}
