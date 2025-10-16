/**
 * Nutrition Module
 * Manages personalized nutrition plans
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NutritionPlan } from '../../entities/nutrition-plan.entity';
import { NutritionService } from './nutrition.service';
import { NutritionController } from './nutrition.controller';

@Module({
  imports: [TypeOrmModule.forFeature([NutritionPlan])],
  controllers: [NutritionController],
  providers: [NutritionService],
})
export class NutritionModule {}
