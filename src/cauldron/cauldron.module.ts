import { Module } from '@nestjs/common';
import { CauldronService } from './cauldron.service';
import { CauldronController } from './cauldron.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [CauldronService],
  controllers: [CauldronController],
})
export class CauldronModule {}
