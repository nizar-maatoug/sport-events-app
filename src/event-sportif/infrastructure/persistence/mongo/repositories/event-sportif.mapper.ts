import { EventSportif } from 'src/event-sportif/domain/entities/event-sportif.entity';
import {
  EventSportifDocument,
  EventSportifMongo,
} from '../event-sportif.schema';
import { UpdateQuery } from 'mongoose';

export const toDomain = (doc: EventSportifDocument): EventSportif => {
  return new EventSportif(
    doc._id.toString(),
    doc.nom,
    doc.sport,
    doc.location,
    doc.dateDebut,
    doc.dateFin,
    doc.status,
    doc.organisateur,
    doc.description,
    doc.posterUrl,
    doc.logoUrl,
    doc.createdAt,
    doc.updatedAt,
    doc.isDeleted ?? false,
  );
};

/** Domaine → Document (CREATE) */
export const toCreateDoc = (
  entity: EventSportif,
): Partial<EventSportifMongo> => {
  return {
    nom: entity.nom,
    sport: entity.sport,
    location: entity.location,
    dateDebut: entity.dateDebut,
    dateFin: entity.dateFin,
    status: entity.status,
    organisateur: entity.organisateur,
    description: entity.description,
    posterUrl: entity.posterUrl,
    logoUrl: entity.logoUrl,
  };
};

/** Convertit PATCH Domaine → UpdateQuery */
export const toUpdateDoc = (
  patch: Partial<EventSportif>,
): UpdateQuery<EventSportifMongo> => {
  const $set: Partial<EventSportifMongo> = {};
  if (patch.nom !== undefined) $set.nom = patch.nom;
  if (patch.sport !== undefined) $set.sport = patch.sport;
  if (patch.location !== undefined) $set.location = patch.location;
  if (patch.dateDebut !== undefined) $set.dateDebut = patch.dateDebut;
  if (patch.dateFin !== undefined) $set.dateFin = patch.dateFin;
  if (patch.status !== undefined) $set.status = patch.status;
  if (patch.organisateur !== undefined) $set.organisateur = patch.organisateur;
  if (patch.description !== undefined) $set.description = patch.description;
  if (patch.posterUrl !== undefined) $set.posterUrl = patch.posterUrl;
  if (patch.logoUrl !== undefined) $set.logoUrl = patch.logoUrl;

  return { $set };
};
