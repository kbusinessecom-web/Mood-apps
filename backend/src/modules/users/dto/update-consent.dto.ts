/**
 * Update Consent DTO
 * GDPR-compliant granular consent management
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateConsentDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  healthDataCollection?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  marketingEmails?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  analyticsTracking?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  dataSharing?: boolean;
}
