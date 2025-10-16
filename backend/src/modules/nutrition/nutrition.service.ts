/**
 * Nutrition Service
 * Retrieves and manages nutrition plans
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NutritionPlan } from '../../entities/nutrition-plan.entity';

@Injectable()
export class NutritionService {
  constructor(
    @InjectRepository(NutritionPlan)
    private nutritionPlanRepository: Repository<NutritionPlan>,
  ) {}

  async getUserPlan(userId: string) {
    const plan = await this.nutritionPlanRepository.findOne({
      where: { userId, isActive: true },
      order: { version: 'DESC' },
    });

    if (!plan) {
      throw new NotFoundException('No nutrition plan found');
    }

    return plan;
  }

  async getPlanHistory(userId: string) {
    const plans = await this.nutritionPlanRepository.find({
      where: { userId },
      order: { version: 'DESC' },
    });

    return plans;
  }
}
