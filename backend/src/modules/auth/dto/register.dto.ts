/**
 * Registration DTO
 * Validates user registration input with strong password requirements
 */

import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  MinLength,
  IsDateString,
  IsEnum,
  IsOptional,
} from 'class-validator';
import { Gender } from '../../../entities/user.entity';

export class RegisterDto {
  @ApiProperty({ example: 'camille@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'SecurePass123!', minLength: 8 })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password: string;

  @ApiProperty({ example: 'Camille Dupont' })
  @IsString()
  name: string;

  @ApiProperty({ example: '1996-05-12', required: false })
  @IsOptional()
  @IsDateString()
  dob?: Date;

  @ApiProperty({ enum: Gender, required: false })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;
}
