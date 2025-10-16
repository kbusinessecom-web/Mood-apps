/**
 * GDPR Controller
 * GDPR compliance endpoints for data export and deletion
 */

import {
  Controller,
  Get,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GdprService } from './gdpr.service';
import { Request } from 'express';

@ApiTags('gdpr')
@Controller('gdpr')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class GdprController {
  constructor(private gdprService: GdprService) {}

  @Get('export')
  @ApiOperation({
    summary: 'Export all user data (GDPR Right to Access)',
    description: 'Returns complete user data in JSON format',
  })
  async exportData(@Req() req: any) {
    return this.gdprService.exportUserData(req.user.id, req.ip);
  }

  @Delete('delete')
  @ApiOperation({
    summary: 'Delete user account (GDPR Right to be Forgotten)',
    description: 'Soft deletes account and anonymizes all personal data',
  })
  async deleteAccount(@Req() req: any) {
    return this.gdprService.deleteUserAccount(req.user.id, req.ip);
  }
}
