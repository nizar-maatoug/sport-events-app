import { Module } from '@nestjs/common';
import { InfrastructureModule } from '../infrastructure/infrastructure.module';
import { EVENT_SPORTIF_SERVICE } from '../tokens';
import { EventSportifServiceImpl } from './event-sportif.service.impl';
import { DomainModule } from '../domain/domain.module';

@Module({
  imports: [InfrastructureModule, DomainModule],
  providers: [
    { provide: EVENT_SPORTIF_SERVICE, useClass: EventSportifServiceImpl },
  ],
  exports: [EVENT_SPORTIF_SERVICE],
})
export class ApplicationModule {}
