// questionnaire.service.ts: Calcule scores & génère plan via ML stub
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { MoodEntry } from '../entities/mood-entry.entity';
import { NutritionPlan } from '../entities/nutrition-plan.entity';
import { AuditLog } from '../entities/audit-log.entity';
import axios from 'axios';
import { computePHQ9Score, computeWHO5Score, isCriticalPHQ9 } from '../utils/scoring';

@Injectable()
export class QuestionnaireService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(MoodEntry) private readonly moods: Repository<MoodEntry>,
    @InjectRepository(NutritionPlan) private readonly plans: Repository<NutritionPlan>,
    @InjectRepository(AuditLog) private readonly audit: Repository<AuditLog>,
  ) {}

  async initial(input: {
    userId: string;
    answersPHQ9: number[];
    answersWHO5: number[];
    additionalInfo?: any;
  }) {
    const user = await this.users.findOneOrFail({ where: { id: input.userId } });
    const phq9 = computePHQ9Score(input.answersPHQ9 || []);
    const who5 = computeWHO5Score(input.answersWHO5 || []);
    const critical = isCriticalPHQ9(phq9);

    const today = new Date().toISOString().slice(0, 10);
    const mood = this.moods.create({
      user,
      date: today,
      phq9_score: phq9,
      who5_score: who5,
      energy: null,
      stress: null,
      note: input.additionalInfo?.note ?? null,
    });
    await this.moods.save(mood);

    // Call ML stub
    const mlUrl = process.env.ML_SERVICE_URL || 'http://ml:8000/recommend';
    const payload = {
      userProfile: { id: user.id, gender: user.gender, dob: user.dob },
      questionnaire: { phq9, who5, answersPHQ9: input.answersPHQ9, answersWHO5: input.answersWHO5 },
      moodHistory: [],
    };
    let planData: any = { nutritionPlan: { meals: [], supplements: [] }, reasoning: ['fallback'] };
    try {
      const res = await axios.post(mlUrl, payload, { timeout: 8000 });
      planData = res.data;
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('ML service unavailable, using fallback plan');
    }

    const plan = this.plans.create({ user, version: 1, meals: planData.nutritionPlan?.meals || [], supplements: planData.nutritionPlan?.supplements || [] });
    await this.plans.save(plan);

    if (critical) {
      const adminEmail = process.env.ADMIN_EMAIL || 'admin@domain.test';
      await this.audit.save(this.audit.create({ user, action: 'CRITICAL_MENTAL_HEALTH', ip: null, meta: { phq9 } }));
      // eslint-disable-next-line no-console
      console.log(`[ALERT] PHQ-9 critique pour ${user.email}. Notifier: ${adminEmail}`);
    }

    return {
      scores: { phq9, who5 },
      critical,
      alert:
        critical
          ? {
              message:
                "Score PHQ-9 critique détecté. Cette application ne fournit pas d'avis médical. Merci de contacter un professionnel de santé.",
              resources: [
                { label: 'Centre de prévention suicide', url: 'https://3114.fr' },
                { label: 'SOS Médecins', url: 'https://www.sosmedecins.fr' },
              ],
            }
          : null,
      plan,
      reasoning: planData.reasoning || [],
    };
  }
}
