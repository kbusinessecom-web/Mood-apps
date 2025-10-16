// plans.service.ts: Accès aux plans
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NutritionPlan } from '../entities/nutrition-plan.entity';

@Injectable()
export class PlansService {
  constructor(@InjectRepository(NutritionPlan) private readonly plans: Repository<NutritionPlan>) {}

  async latestForUser(userId: string) {
    return this.plans.findOne({ where: { user: { id: userId } }, order: { lastUpdated: 'DESC' } as any });
  }
}
