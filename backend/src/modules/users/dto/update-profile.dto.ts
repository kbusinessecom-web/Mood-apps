/**
 * Update Profile DTO
 * Allows users to update their profile information and preferences
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsDateString, IsEnum, IsObject, IsArray } from 'class-validator';
import { Gender } from '../../../entities/user.entity';

export class UpdateProfileDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dob?: Date;

  @ApiProperty({ enum: Gender, required: false })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiProperty({
    required: false,
    description: 'User goals, dietary preferences, allergies, etc.',
    example: {
      goals: ['improve_mood', 'better_sleep'],
      dietaryPreferences: ['vegetarian'],
      allergies: ['gluten'],
      medications: [],
      activityLevel: 'moderate',
    },
  })
  @IsOptional()
  @IsObject()
  profile?: {
    goals?: string[];
    dietaryPreferences?: string[];
    allergies?: string[];
    medications?: string[];
    activityLevel?: string;
  };
}
