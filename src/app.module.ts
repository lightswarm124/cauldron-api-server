import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CauldronModule } from './cauldron/cauldron.module';
import { BcmrModule } from './bcmr/bcmr.module';
import { OracleModule } from './oracle/oracle.module';
import { MiscService } from './misc/misc.service';
import { MiscController } from './misc/misc.controller';
import { MiscModule } from './misc/misc.module';

@Module({
  imports: [CauldronModule, BcmrModule, OracleModule, MiscModule],
  controllers: [AppController, MiscController],
  providers: [AppService, MiscService],
})
export class AppModule {}
