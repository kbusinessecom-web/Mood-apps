/**
 * GDPR Module
 * Handles GDPR compliance: data export and account deletion
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { NutritionPlan } from '../../entities/nutrition-plan.entity';
import { Subscription } from '../../entities/subscription.entity';
import { AuditLog } from '../../entities/audit-log.entity';
import { GdprService } from './gdpr.service';
import { GdprController } from './gdpr.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      MoodEntry,
      NutritionPlan,
      Subscription,
      AuditLog,
    ]),
  ],
  controllers: [GdprController],
  providers: [GdprService],
})
export class GdprModule {}
