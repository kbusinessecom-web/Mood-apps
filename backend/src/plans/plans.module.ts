// plans.module.ts: Récupération du plan nutritionnel par utilisateur
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NutritionPlan } from '../entities/nutrition-plan.entity';
import { PlansService } from './plans.service';
import { PlansController } from './plans.controller';

@Module({
  imports: [TypeOrmModule.forFeature([NutritionPlan])],
  controllers: [PlansController],
  providers: [PlansService],
})
export class PlansModule {}
