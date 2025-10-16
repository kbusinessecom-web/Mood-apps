// dto.ts: DTOs pour auth
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty() @IsEmail() email!: string;
  @ApiProperty() @IsString() @MinLength(8) password!: string;
  @ApiProperty() @IsString() @IsNotEmpty() name!: string;
  @ApiProperty({ required: false }) @IsOptional() dob?: string;
  @ApiProperty({ required: false }) @IsOptional() gender?: string;
  @ApiProperty({ required: false, description: 'Consentements granulaires' })
  @IsOptional() consent?: Record<string, boolean>;
}

export class LoginDto {
  @ApiProperty() @IsEmail() email!: string;
  @ApiProperty() @IsString() @MinLength(8) password!: string;
}

export class RefreshDto {
  @ApiProperty() @IsString() refreshToken!: string;
}
