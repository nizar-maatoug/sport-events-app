import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  EventSportifMongo,
  EventSportifSchema,
} from './persistence/mongo/event-sportif.schema';
import { EVENT_SPORTIF_REPOSITORY } from '../tokens';
import { MongoEventSportifRepository } from './persistence/mongo/repositories/event-sportif.repository.mongo';
import { DomainModule } from '../domain/domain.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: EventSportifMongo.name, schema: EventSportifSchema },
    ]),
    DomainModule,
  ],
  providers: [
    {
      provide: EVENT_SPORTIF_REPOSITORY,
      useClass: MongoEventSportifRepository,
    },
  ],
  exports: [EVENT_SPORTIF_REPOSITORY],
})
export class InfrastructureModule {}
