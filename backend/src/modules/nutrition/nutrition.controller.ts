/**
 * Nutrition Controller
 * Endpoints for nutrition plan access
 */

import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { NutritionService } from './nutrition.service';

@ApiTags('nutrition')
@Controller('plans')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class NutritionController {
  constructor(private nutritionService: NutritionService) {}

  @Get()
  @ApiOperation({ summary: 'Get current nutrition plan' })
  async getCurrentPlan(@Req() req: any) {
    return this.nutritionService.getUserPlan(req.user.id);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get nutrition plan history' })
  async getPlanHistory(@Req() req: any) {
    return this.nutritionService.getPlanHistory(req.user.id);
  }
}
