import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EVENT_SPORTIF_REPOSITORY } from '../tokens';
import * as ES from '../domain/repositories/event-sportif.repository';
import {
  EventSportifCreateProps,
  EventSportifService,
  EventSportifUpdateProps,
} from '../domain/services/event-sportif.service';
import { EventSportif } from '../domain/entities/event-sportif.entity';
import { createInputToDomain } from './dto/create-event-sportif.input';

@Injectable()
export class EventSportifServiceImpl implements EventSportifService {
  constructor(
    @Inject(EVENT_SPORTIF_REPOSITORY)
    private readonly repo: ES.EventSportifRepository,
  ) {}

  async create(input: EventSportifCreateProps): Promise<EventSportif> {
    if (input.dateFin < input.dateDebut) {
      throw new BadRequestException(
        'dateFin doit être postérieure ou égale à dateDebut.',
      );
    }
    const eventSportif = createInputToDomain(input);
    return this.repo.create(eventSportif);
  }

  async list(): Promise<EventSportif[]> {
    return this.repo.findAll();
  }

  async getById(id: string): Promise<EventSportif> {
    const found = await this.repo.findById(id);
    if (!found || found.isDeleted)
      throw new NotFoundException('Événement introuvable');
    return found;
  }

  async update(
    id: string,
    patch: EventSportifUpdateProps,
  ): Promise<EventSportif> {
    if (patch.dateDebut && patch.dateFin && patch.dateFin < patch.dateDebut) {
      throw new BadRequestException(
        'dateFin doit être postérieure ou égale à dateDebut.',
      );
    }
    const updated = await this.repo.update(id, patch);
    if (!updated) throw new NotFoundException('Événement introuvable');
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    await this.repo.softDelete(id);
  }

  async close(id: string): Promise<EventSportif> {
    const ev = await this.getById(id);
    ev.close();
    return (await this.repo.update(id, { status: ev.status }))!;
  }

  async cancel(id: string): Promise<EventSportif> {
    const ev = await this.getById(id);
    ev.cancel();
    return (await this.repo.update(id, { status: ev.status }))!;
  }

  async reopen(id: string): Promise<EventSportif> {
    const ev = await this.getById(id);
    ev.reOpen();
    return (await this.repo.update(id, { status: ev.status }))!;
  }
}
