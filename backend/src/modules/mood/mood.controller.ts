/**
 * Mood Controller
 * Endpoints for mood tracking and timeline
 */

import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { MoodService } from './mood.service';
import { CreateMoodEntryDto } from './dto/create-mood-entry.dto';
import { Request } from 'express';

@ApiTags('mood')
@Controller('mood')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class MoodController {
  constructor(private moodService: MoodService) {}

  @Post()
  @ApiOperation({ summary: 'Create daily mood entry' })
  async createMoodEntry(
    @Body() dto: CreateMoodEntryDto,
    @Req() req: any,
  ) {
    return this.moodService.createMoodEntry(dto, req.user.id, req.ip);
  }

  @Get()
  @ApiOperation({ summary: 'Get mood timeline' })
  @ApiQuery({ name: 'from', required: false, example: '2025-09-01' })
  @ApiQuery({ name: 'to', required: false, example: '2025-10-16' })
  async getMoodTimeline(
    @Query('from') from: string,
    @Query('to') to: string,
    @Req() req: any,
  ) {
    return this.moodService.getMoodTimeline(req.user.id, from, to);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get mood statistics and trends' })
  @ApiQuery({ name: 'days', required: false, example: 30 })
  async getMoodStats(
    @Query('days') days: string,
    @Req() req: any,
  ) {
    return this.moodService.getMoodStats(req.user.id, parseInt(days) || 30);
  }
}
