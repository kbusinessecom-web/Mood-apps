// questionnaire.module.ts: PHQ-9 / WHO-5 scoring + flow initial
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestionnaireController } from './questionnaire.controller';
import { QuestionnaireService } from './questionnaire.service';
import { User } from '../entities/user.entity';
import { MoodEntry } from '../entities/mood-entry.entity';
import { NutritionPlan } from '../entities/nutrition-plan.entity';
import { AuditLog } from '../entities/audit-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, MoodEntry, NutritionPlan, AuditLog])],
  controllers: [QuestionnaireController],
  providers: [QuestionnaireService],
})
export class QuestionnaireModule {}
