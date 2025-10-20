import { Module } from '@nestjs/common';
import { ApplicationModule } from '../application/application.module';
import { EventSportifController } from './rest/event-sportif.controller';

@Module({
  imports: [ApplicationModule],
  controllers: [EventSportifController],
})
export class EventSportifInterfaceModule {}
