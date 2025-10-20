import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Sport } from 'src/shared/domain/enums/sports.enum';
import { EventStatus } from 'src/shared/domain/enums/event-status.enum';
import { baseSchemaPlugin } from 'src/shared/infrastructure/mongo/base.schema';
import { BaseDocFields } from 'src/shared/infrastructure/mongo/base.type';

@Schema({ collection: 'event_sportif' })
export class EventSportifMongo {
  @Prop({ required: true, trim: true, maxlength: 200 })
  nom!: string;

  @Prop({ required: true, enum: Object.values(Sport) })
  sport!: Sport;

  @Prop({ required: true, trim: true, maxlength: 500 })
  location!: string;

  @Prop({ required: true })
  dateDebut!: Date;

  @Prop({ required: true })
  dateFin!: Date;

  @Prop({
    required: true,
    enum: Object.values(EventStatus),
    default: EventStatus.OPEN,
  })
  status!: EventStatus;

  @Prop({ required: true, trim: true })
  organisateur!: string;

  @Prop({ required: false, trim: true, maxlength: 2000 })
  description?: string;

  @Prop({ required: false, trim: true })
  posterUrl?: string;

  @Prop({ required: false, trim: true })
  logoUrl?: string;

  // createdAt/updatedAt via timestamps
  // isDeleted via plugin
}

export type EventSportifDocument = HydratedDocument<
  EventSportifMongo & BaseDocFields
>;
export const EventSportifSchema =
  SchemaFactory.createForClass(EventSportifMongo);

// Contraintes supplémentaires côté base
EventSportifSchema.plugin(baseSchemaPlugin);

// Index utiles pour filtrage/tri
EventSportifSchema.index({ status: 1, dateDebut: -1 });
EventSportifSchema.index({ sport: 1, dateDebut: -1 });
