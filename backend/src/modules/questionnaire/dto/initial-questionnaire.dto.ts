/**
 * Initial Questionnaire DTO
 * Contains PHQ-9, WHO-5, and additional context for personalized recommendations
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayMinSize, ArrayMaxSize, IsOptional, IsObject } from 'class-validator';

export class InitialQuestionnaireDto {
  @ApiProperty({
    description: 'PHQ-9 answers (9 questions, each 0-3)',
    example: [1, 2, 1, 0, 2, 1, 1, 0, 1],
    type: [Number],
  })
  @IsArray()
  @ArrayMinSize(9)
  @ArrayMaxSize(9)
  phq9Answers: number[];

  @ApiProperty({
    description: 'WHO-5 answers (5 questions, each 0-5)',
    example: [3, 2, 3, 2, 3],
    type: [Number],
  })
  @IsArray()
  @ArrayMinSize(5)
  @ArrayMaxSize(5)
  who5Answers: number[];

  @ApiProperty({
    required: false,
    description: 'Additional context for personalized recommendations',
    example: {
      energy: 6,
      stress: 7,
      sleepHours: 6,
      exerciseFrequency: 'moderate',
      note: 'Fatigue persistante',
    },
  })
  @IsOptional()
  @IsObject()
  additionalInfo?: {
    energy?: number;
    stress?: number;
    sleepHours?: number;
    exerciseFrequency?: string;
    note?: string;
  };
}
