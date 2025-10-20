import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateEventSportifDto } from './dto/create-event-sportif.dto';
import { UpdateEventSportifDto } from './dto/update-event-sportif.dto';
import { EVENT_SPORTIF_SERVICE } from '../../tokens';
import * as ES from '../../domain/services/event-sportif.service';
import { EventStatus } from 'src/shared/domain/enums/event-status.enum';
import { EventSportif } from 'src/event-sportif/domain/entities/event-sportif.entity';

@Controller('event-sportifs')
export class EventSportifController {
  constructor(
    @Inject(EVENT_SPORTIF_SERVICE)
    private readonly service: ES.EventSportifService,
  ) {}

  @Post()
  async create(@Body() dto: CreateEventSportifDto) {
    const e = await this.service.create({
      nom: dto.nom,
      sport: dto.sport,
      location: dto.location,
      dateDebut: new Date(dto.dateDebut),
      dateFin: new Date(dto.dateFin),
      status: dto.status ?? EventStatus.OPEN,
      organisateur: dto.organisateur,
      description: dto.description,
      posterUrl: dto.posterUrl,
      logoUrl: dto.logoUrl,
    });
    return this.toResponse(e);
  }

  @Get()
  async list() {
    const items = await this.service.list();
    return items.map(this.toResponse);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const e = await this.service.getById(id);
    return this.toResponse(e);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateEventSportifDto) {
    const e = await this.service.update(id, {
      nom: dto.nom,
      sport: dto.sport,
      location: dto.location,
      dateDebut: dto.dateDebut ? new Date(dto.dateDebut) : undefined,
      dateFin: dto.dateFin ? new Date(dto.dateFin) : undefined,
      status: dto.status,
      organisateur: dto.organisateur,
      description: dto.description,
      posterUrl: dto.posterUrl,
      logoUrl: dto.logoUrl,
    });
    return this.toResponse(e);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.service.softDelete(id);
    return { success: true };
  }

  @Patch(':id/close')
  async close(@Param('id') id: string) {
    return this.toResponse(await this.service.close(id));
  }

  @Patch(':id/cancel')
  async cancel(@Param('id') id: string) {
    return this.toResponse(await this.service.cancel(id));
  }

  @Patch(':id/reopen')
  async reopen(@Param('id') id: string) {
    return this.toResponse(await this.service.reopen(id));
  }

  private toResponse = (e: EventSportif) => ({
    id: e.id,
    nom: e.nom,
    sport: e.sport,
    location: e.location,
    dateDebut: e.dateDebut?.toISOString(),
    dateFin: e.dateFin?.toISOString(),
    status: e.status,
    organisateur: e.organisateur,
    description: e.description ?? null,
    posterUrl: e.posterUrl ?? null,
    logoUrl: e.logoUrl ?? null,
    createdAt: e.createdAt?.toISOString() ?? null,
    updatedAt: e.updatedAt?.toISOString() ?? null,
  });
}
