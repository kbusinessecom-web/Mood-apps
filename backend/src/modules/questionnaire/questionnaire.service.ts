/**
 * Questionnaire Service
 * Processes PHQ-9 and WHO-5 questionnaires, calculates scores, triggers alerts
 * Calls ML service to generate personalized nutrition plan
 */

import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { User } from '../../entities/user.entity';
import { AuditLog, AuditAction } from '../../entities/audit-log.entity';
import { NutritionPlan } from '../../entities/nutrition-plan.entity';
import { InitialQuestionnaireDto } from './dto/initial-questionnaire.dto';

@Injectable()
export class QuestionnaireService {
  private readonly CRITICAL_PHQ9_THRESHOLD = parseInt(
    process.env.CRITICAL_PHQ9_THRESHOLD || '20',
  );

  constructor(
    @InjectRepository(MoodEntry)
    private moodEntryRepository: Repository<MoodEntry>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
    @InjectRepository(NutritionPlan)
    private nutritionPlanRepository: Repository<NutritionPlan>,
    private httpService: HttpService,
  ) {}

  /**
   * Calculate PHQ-9 score (Patient Health Questionnaire - 9 items)
   * Each question scored 0-3, total range 0-27
   * 0-4: Minimal depression
   * 5-9: Mild depression
   * 10-14: Moderate depression
   * 15-19: Moderately severe depression
   * 20-27: Severe depression (CRITICAL - requires immediate attention)
   */
  calculatePHQ9Score(answers: number[]): number {
    if (answers.length !== 9) {
      throw new BadRequestException('PHQ-9 requires exactly 9 answers');
    }

    // Validate each answer is 0-3
    if (answers.some((a) => a < 0 || a > 3)) {
      throw new BadRequestException('PHQ-9 answers must be between 0 and 3');
    }

    return answers.reduce((sum, val) => sum + val, 0);
  }

  /**
   * Calculate WHO-5 score (WHO Well-Being Index - 5 items)
   * Each question scored 0-5, multiply sum by 4 to get percentage (0-100)
   * Score < 50: Poor well-being, consider depression screening
   * Score < 28: Likely depression
   */
  calculateWHO5Score(answers: number[]): number {
    if (answers.length !== 5) {
      throw new BadRequestException('WHO-5 requires exactly 5 answers');
    }

    // Validate each answer is 0-5
    if (answers.some((a) => a < 0 || a > 5)) {
      throw new BadRequestException('WHO-5 answers must be between 0 and 5');
    }

    const rawScore = answers.reduce((sum, val) => sum + val, 0);
    return rawScore * 4; // Convert to 0-100 scale
  }

  async processInitialQuestionnaire(
    dto: InitialQuestionnaireDto,
    userId: string,
    ip?: string,
  ) {
    // Calculate scores
    const phq9Score = this.calculatePHQ9Score(dto.phq9Answers);
    const who5Score = this.calculateWHO5Score(dto.who5Answers);

    // Check for critical mental health condition
    const isCritical = phq9Score >= this.CRITICAL_PHQ9_THRESHOLD;

    // Create mood entry
    const moodEntry = this.moodEntryRepository.create({
      userId,
      date: new Date(),
      phq9Score,
      who5Score,
      phq9Answers: dto.phq9Answers,
      who5Answers: dto.who5Answers,
      criticalAlert: isCritical,
      energy: dto.additionalInfo?.energy,
      stress: dto.additionalInfo?.stress,
      note: dto.additionalInfo?.note,
    });

    await this.moodEntryRepository.save(moodEntry);

    // If critical, trigger alert
    if (isCritical) {
      await this.triggerCriticalAlert(userId, phq9Score, ip);
    }

    // Get user profile for ML recommendation
    const user = await this.userRepository.findOne({ where: { id: userId } });

    // Get mood history for ML context
    const moodHistory = await this.moodEntryRepository.find({
      where: { userId },
      order: { date: 'DESC' },
      take: 30,
    });

    // Call ML service to generate nutrition plan
    const nutritionPlan = await this.generateNutritionPlan(
      user,
      { phq9Score, who5Score, ...dto.additionalInfo },
      moodHistory,
    );

    // Save nutrition plan
    const plan = this.nutritionPlanRepository.create({
      userId,
      version: 1,
      meals: nutritionPlan.meals,
      supplements: nutritionPlan.supplements,
      mlMetadata: {
        rulesApplied: nutritionPlan.reasoning,
        generatedAt: new Date(),
      },
    });

    await this.nutritionPlanRepository.save(plan);

    // Audit log
    await this.createAuditLog(userId, AuditAction.PLAN_GENERATED, ip, {
      phq9Score,
      who5Score,
      isCritical,
    });

    return {
      moodEntry: {
        id: moodEntry.id,
        phq9Score,
        who5Score,
        criticalAlert: isCritical,
      },
      nutritionPlan: plan,
      alert: isCritical
        ? {
            severity: 'critical',
            message:
              'Vos réponses indiquent une détresse importante. Nous vous encourageons vivement à contacter un professionnel de santé mentale.',
            resources: [
              {
                name: 'Numéro national de prévention du suicide',
                phone: '3114',
                available: '24/7',
              },
              {
                name: 'SOS Amitié',
                phone: '09 72 39 40 50',
                available: '24/7',
              },
            ],
          }
        : null,
    };
  }

  private async triggerCriticalAlert(
    userId: string,
    phq9Score: number,
    ip?: string,
  ) {
    // Log critical alert
    await this.createAuditLog(userId, AuditAction.CRITICAL_ALERT_TRIGGERED, ip, {
      phq9Score,
      timestamp: new Date(),
    });

    // In production: Send email to admin/support team
    // await this.emailService.sendCriticalAlert(userId, phq9Score);

    console.error(`🚨 CRITICAL MENTAL HEALTH ALERT - User ${userId}, PHQ-9: ${phq9Score}`);
  }

  private async generateNutritionPlan(
    user: User,
    questionnaire: any,
    moodHistory: MoodEntry[],
  ) {
    try {
      const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://ml:8000/recommend';

      const response = await firstValueFrom(
        this.httpService.post(mlServiceUrl, {
          userProfile: {
            age: user.dob ? this.calculateAge(user.dob) : null,
            gender: user.gender,
            goals: user.profile?.goals || [],
            dietaryPreferences: user.profile?.dietaryPreferences || [],
            allergies: user.profile?.allergies || [],
          },
          questionnaire,
          moodHistory: moodHistory.map((entry) => ({
            date: entry.date,
            phq9Score: entry.phq9Score,
            who5Score: entry.who5Score,
            energy: entry.energy,
            stress: entry.stress,
          })),
        }),
      );

      return response.data;
    } catch (error) {
      console.error('ML Service error:', error.message);
      
      // Fallback to basic recommendation
      return this.getFallbackRecommendation(questionnaire);
    }
  }

  private getFallbackRecommendation(questionnaire: any) {
    return {
      meals: [
        {
          name: 'Petit-déjeuner équilibré',
          type: 'breakfast',
          ingredients: ['Flocons d\'avoine', 'Banane', 'Amandes', 'Miel'],
          nutrition: { calories: 350, protein: 12, carbs: 45, fat: 15 },
        },
      ],
      supplements: [],
      reasoning: ['Recommandation de base en attente de personnalisation'],
    };
  }

  private calculateAge(dob: Date): number {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  private async createAuditLog(
    userId: string,
    action: AuditAction,
    ip?: string,
    meta?: any,
  ) {
    const log = this.auditLogRepository.create({
      userId,
      action,
      ip,
      meta,
    });
    await this.auditLogRepository.save(log);
  }
}
