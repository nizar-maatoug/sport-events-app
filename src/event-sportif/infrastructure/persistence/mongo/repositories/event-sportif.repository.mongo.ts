import { InjectModel } from '@nestjs/mongoose';
import { EventSportifRepository } from 'src/event-sportif/domain/repositories/event-sportif.repository';
import {
  EventSportifDocument,
  EventSportifMongo,
} from '../event-sportif.schema';
import { Model } from 'mongoose';
import { EventSportif } from 'src/event-sportif/domain/entities/event-sportif.entity';
import { toCreateDoc, toDomain, toUpdateDoc } from './event-sportif.mapper';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MongoEventSportifRepository implements EventSportifRepository {
  constructor(
    @InjectModel(EventSportifMongo.name)
    private readonly model: Model<EventSportifDocument>,
  ) {}

  async create(entity: EventSportif): Promise<EventSportif> {
    const doc = await this.model.create(toCreateDoc(entity));
    return toDomain(doc);
  }

  async findAll(): Promise<EventSportif[]> {
    const docs = await this.model
      .find({ isDeleted: false })
      .sort({ createdAt: -1 });
    return docs.map(d => toDomain(d));
  }

  
  async findById(id: string): Promise<EventSportif | null> {
    const doc = await this.model.findById(id);
    return doc ? toDomain(doc) : null;
  }

  async update(
    id: string,
    patch: Partial<EventSportif>,
  ): Promise<EventSportif | null> {
    const update = toUpdateDoc(patch);
    const doc = await this.model.findByIdAndUpdate(id, update, { new: true });
    return doc ? toDomain(doc) : null;
  }

  async softDelete(id: string): Promise<void> {
    await this.model.findByIdAndUpdate(id, { $set: { isDeleted: true } });
  }
}