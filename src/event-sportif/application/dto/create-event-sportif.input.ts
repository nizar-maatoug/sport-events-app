import { Sport } from 'src/shared/domain/enums/sports.enum';
import { EventStatus } from 'src/shared/domain/enums/event-status.enum';
import { EventSportif } from 'src/event-sportif/domain/entities/event-sportif.entity';

export class CreateEventSportifInput {
  nom!: string;
  sport!: Sport;
  location!: string;
  dateDebut!: Date;
  dateFin!: Date;
  status: EventStatus = EventStatus.OPEN;
  organisateur!: string;
  description?: string;
  posterUrl?: string;
  logoUrl?: string;
}

export const createInputToDomain = (
  dto: CreateEventSportifInput,
): EventSportif => {
  return new EventSportif(
    undefined,
    dto.nom,
    dto.sport,
    dto.location,
    dto.dateDebut,
    dto.dateFin,
    dto.status,
    dto.organisateur,
    dto.description,
    dto.posterUrl,
    dto.logoUrl,
  );
};
