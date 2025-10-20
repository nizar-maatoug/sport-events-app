import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';
import { Sport } from 'src/shared/domain/enums/sports.enum';
import { EventStatus } from 'src/shared/domain/enums/event-status.enum';

export class CreateEventSportifDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  nom!: string;
  @IsEnum(Sport) sport!: Sport;
  @IsString() @IsNotEmpty() @MaxLength(500) location!: string;
  @IsDateString() dateDebut!: string;
  @IsDateString() dateFin!: string;
  @IsOptional() @IsEnum(EventStatus) status?: EventStatus;
  @IsString() @IsNotEmpty() organisateur!: string;
  @IsOptional() @IsString() @MaxLength(2000) description?: string;
  @IsOptional() @IsUrl() posterUrl?: string;
  @IsOptional() @IsUrl() logoUrl?: string;
}
