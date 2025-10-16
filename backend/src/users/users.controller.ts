// users.controller.ts: Endpoints profil utilisateur
import { Body, Controller, Get, Put, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { UsersService } from './users.service';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me')
  async me(@Req() req: any) {
    return this.users.me(req.user.userId);
  }

  @Put('me')
  async update(@Req() req: any, @Body() body: any) {
    return this.users.updateProfile(req.user.userId, body);
  }
}
