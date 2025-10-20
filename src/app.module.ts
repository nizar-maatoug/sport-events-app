import { Module } from '@nestjs/common';

import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';
import { EventSportifModule } from './event-sportif/event-sportif.module';

@Module({
  imports: [CoreModule, SharedModule, EventSportifModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
