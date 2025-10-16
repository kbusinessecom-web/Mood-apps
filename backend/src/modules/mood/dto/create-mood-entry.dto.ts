/**
 * Create Mood Entry DTO
 * Daily mood check-in with optional PHQ-9/WHO-5 scores
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsInt, IsDateString, IsString, Min, Max } from 'class-validator';

export class CreateMoodEntryDto {
  @ApiProperty({ required: false, example: '2025-10-16' })
  @IsOptional()
  @IsDateString()
  date?: Date;

  @ApiProperty({ required: false, minimum: 0, maximum: 27 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(27)
  phq9Score?: number;

  @ApiProperty({ required: false, minimum: 0, maximum: 100 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  who5Score?: number;

  @ApiProperty({ required: false, minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  energy?: number;

  @ApiProperty({ required: false, minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  stress?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  note?: string;
}
