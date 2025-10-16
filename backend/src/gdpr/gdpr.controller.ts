// gdpr.controller.ts: POST /gdpr/export/:userId, DELETE /gdpr/delete/:userId
import { Controller, Delete, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GdprService } from './gdpr.service';

@ApiTags('gdpr')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('gdpr')
export class GdprController {
  constructor(private readonly service: GdprService) {}

  @Post('export/:userId')
  async export(@Param('userId') userId: string) {
    return this.service.export(userId);
  }

  @Delete('delete/:userId')
  async remove(@Param('userId') userId: string) {
    return this.service.delete(userId);
  }
}
