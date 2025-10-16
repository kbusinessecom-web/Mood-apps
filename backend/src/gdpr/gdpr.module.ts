// gdpr.module.ts: Export/suppression de données personnelles
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GdprController } from './gdpr.controller';
import { GdprService } from './gdpr.service';
import { User } from '../entities/user.entity';
import { MoodEntry } from '../entities/mood-entry.entity';
import { NutritionPlan } from '../entities/nutrition-plan.entity';
import { AuditLog } from '../entities/audit-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, MoodEntry, NutritionPlan, AuditLog])],
  controllers: [GdprController],
  providers: [GdprService],
})
export class GdprModule {}
