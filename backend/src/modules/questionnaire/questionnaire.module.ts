/**
 * Questionnaire Module
 * Handles PHQ-9 and WHO-5 mental health questionnaires with scoring and critical alerts
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { User } from '../../entities/user.entity';
import { AuditLog } from '../../entities/audit-log.entity';
import { NutritionPlan } from '../../entities/nutrition-plan.entity';
import { QuestionnaireService } from './questionnaire.service';
import { QuestionnaireController } from './questionnaire.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([MoodEntry, User, AuditLog, NutritionPlan]),
    HttpModule,
  ],
  controllers: [QuestionnaireController],
  providers: [QuestionnaireService],
  exports: [QuestionnaireService],
})
export class QuestionnaireModule {}
