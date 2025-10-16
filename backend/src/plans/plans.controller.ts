// plans.controller.ts: GET /plans/:userId
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PlansService } from './plans.service';

@ApiTags('plans')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('plans')
export class PlansController {
  constructor(private readonly service: PlansService) {}

  @Get(':userId')
  async get(@Param('userId') userId: string) {
    return this.service.latestForUser(userId);
  }
}
