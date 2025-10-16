/**
 * Users Controller
 * Endpoints for user profile management and consent
 */

import {
  Controller,
  Get,
  Put,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdateConsentDto } from './dto/update-consent.dto';
import { Request } from 'express';

@ApiTags('users')
@Controller('users')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  async getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.id);
  }

  @Put('me')
  @ApiOperation({ summary: 'Update user profile' })
  async updateProfile(
    @Body() dto: UpdateProfileDto,
    @Req() req: any,
  ) {
    return this.usersService.updateProfile(req.user.id, dto, req.ip);
  }

  @Put('me/consent')
  @ApiOperation({ summary: 'Update consent preferences (GDPR)' })
  async updateConsent(
    @Body() dto: UpdateConsentDto,
    @Req() req: any,
  ) {
    return this.usersService.updateConsent(req.user.id, dto, req.ip);
  }
}
