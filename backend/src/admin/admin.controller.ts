// admin.controller.ts: GET /admin/users (admin only)
import { Controller, Get, Query, UseGuards, Req, ForbiddenException } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminService } from './admin.service';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly service: AdminService) {}

  @Get('users')
  async users(@Req() req: any, @Query('page') page = '1', @Query('limit') limit = '20') {
    if (req.user.role !== 'admin') throw new ForbiddenException();
    return this.service.list(parseInt(page), parseInt(limit));
  }
}
