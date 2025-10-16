// supplements.controller.ts: POST /supplements/search
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { SupplementsService } from './supplements.service';

@ApiTags('supplements')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('supplements')
export class SupplementsController {
  constructor(private readonly service: SupplementsService) {}

  @Post('search')
  async search(@Body() body: any) {
    const { query = '', filters = {} } = body || {};
    return this.service.search(query, filters);
  }
}
