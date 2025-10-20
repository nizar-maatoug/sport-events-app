import { EventSportif } from '../entities/event-sportif.entity';

export interface EventSportifRepository {
  create(entity: EventSportif): Promise<EventSportif>;
  findAll(): Promise<EventSportif[]>;
  findById(id: string): Promise<EventSportif | null>;
  update(
    id: string,
    patch: Partial<EventSportif>,
  ): Promise<EventSportif | null>;
  softDelete(id: string): Promise<void>;
}
