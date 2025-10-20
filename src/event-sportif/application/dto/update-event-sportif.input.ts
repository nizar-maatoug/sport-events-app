import { Sport } from 'src/shared/domain/enums/sports.enum';
import { EventStatus } from 'src/shared/domain/enums/event-status.enum';

export class UpdateEventSportifInput {
  nom?: string;
  sport?: Sport;
  location?: string;
  dateDebut?: Date;
  dateFin?: Date;
  status?: EventStatus;
  organisateurId?: string;
  description?: string;
  posterUrl?: string;
  logoUrl?: string;
}
