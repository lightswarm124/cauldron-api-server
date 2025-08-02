import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { MiscService } from './misc.service';
import { MiscController } from './misc.controller';

@Module({
  imports: [HttpModule],
  providers: [MiscService],
  controllers: [MiscController],
})
export class MiscModule {}
