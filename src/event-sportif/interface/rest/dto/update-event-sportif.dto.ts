import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';
import { Sport } from 'src/shared/domain/enums/sports.enum';
import { EventStatus } from 'src/shared/domain/enums/event-status.enum';

export class UpdateEventSportifDto {
  @IsOptional() @IsString() @MaxLength(200) nom?: string;
  @IsOptional() @IsEnum(Sport) sport?: Sport;
  @IsOptional() @IsString() @MaxLength(500) location?: string;
  @IsOptional() @IsDateString() dateDebut?: string;
  @IsOptional() @IsDateString() dateFin?: string;
  @IsOptional() @IsEnum(EventStatus) status?: EventStatus;
  @IsOptional() @IsString() organisateur?: string;
  @IsOptional() @IsString() @MaxLength(2000) description?: string;
  @IsOptional() @IsUrl() posterUrl?: string;
  @IsOptional() @IsUrl() logoUrl?: string;
}
