// mood.controller.ts: Endpoints POST /mood et GET /mood/:userId
import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { MoodService } from './mood.service';

@ApiTags('mood')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('mood')
export class MoodController {
  constructor(private readonly service: MoodService) {}

  @Post()
  async create(@Req() req: any, @Body() body: any) {
    return this.service.create(req.user.userId, body);
  }

  @Get(':userId')
  async range(@Param('userId') userId: string, @Query('from') from?: string, @Query('to') to?: string) {
    return this.service.timeline(userId, from, to);
  }
}
