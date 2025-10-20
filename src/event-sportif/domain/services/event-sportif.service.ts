import { EventStatus } from 'src/shared/domain/enums/event-status.enum';
import { Sport } from 'src/shared/domain/enums/sports.enum';
import { EventSportif } from '../entities/event-sportif.entity';

export type EventSportifCreateProps = {
  nom: string;
  sport: Sport;
  location: string;
  dateDebut: Date;
  dateFin: Date;
  status: EventStatus;
  organisateur: string;
  description?: string;
  posterUrl?: string;
  logoUrl?: string;
};

export type EventSportifUpdateProps = Partial<EventSportifCreateProps>;

export interface EventSportifService {
  create(input: EventSportifCreateProps): Promise<EventSportif>;
  list(): Promise<EventSportif[]>;
  getById(id: string): Promise<EventSportif>;
  update(id: string, patch: EventSportifUpdateProps): Promise<EventSportif>;
  softDelete(id: string): Promise<void>;
  close(id: string): Promise<EventSportif>;
  cancel(id: string): Promise<EventSportif>;
  reopen(id: string): Promise<EventSportif>;
}
