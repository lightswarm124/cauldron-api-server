import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { BcmrService } from './bcmr.service';
import { BcmrController } from './bcmr.controller';

@Module({
  imports: [HttpModule],
  providers: [BcmrService],
  controllers: [BcmrController],
})
export class BcmrModule {}
