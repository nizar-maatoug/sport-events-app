import { BaseEntity } from 'src/shared/domain/base.entity';
import { EventStatus } from 'src/shared/domain/enums/event-status.enum';
import { Sport } from 'src/shared/domain/enums/sports.enum';

export class EventSportif extends BaseEntity {
  constructor(
    public readonly id: string | undefined,
    public nom: string,
    public sport: Sport,
    public location: string,
    public dateDebut: Date,
    public dateFin: Date,
    public status: EventStatus,
    public organisateur: string,
    public description?: string,
    public posterUrl?: string,
    public logoUrl?: string,
    public createdAt?: Date,
    public updatedAt?: Date,
    public isDeleted: boolean = false,
  ) {
    super(id, createdAt, updatedAt);
    this.ensureValid();
  }

  /** Invariants métier minimales */
  private ensureValid() {
    if (!this.nom?.trim()) {
      throw new Error('Le nom de l’événement est obligatoire.');
    }
    if (!this.location?.trim()) {
      throw new Error('Le lieu (location) est obligatoire.');
    }
    if (!(this.dateDebut instanceof Date) || isNaN(this.dateDebut.getTime())) {
      throw new Error('dateDebut invalide.');
    }
    if (!(this.dateFin instanceof Date) || isNaN(this.dateFin.getTime())) {
      throw new Error('dateFin invalide.');
    }
    if (this.dateFin < this.dateDebut) {
      throw new Error('dateFin doit être postérieure ou égale à dateDebut.');
    }
  }

  /** Quelques opérations métier utiles (optionnel) */
  close() {
    this.status = EventStatus.CLOSED;
  }

  cancel() {
    this.status = EventStatus.CANCELLED;
  }

  reOpen() {
    this.status = EventStatus.OPEN;
  }
}
