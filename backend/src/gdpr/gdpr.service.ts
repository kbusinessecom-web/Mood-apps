// gdpr.service.ts: Génère export JSON et supprime (anonymise) compte
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { MoodEntry } from '../entities/mood-entry.entity';
import { NutritionPlan } from '../entities/nutrition-plan.entity';
import { AuditLog } from '../entities/audit-log.entity';

@Injectable()
export class GdprService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(MoodEntry) private readonly moods: Repository<MoodEntry>,
    @InjectRepository(NutritionPlan) private readonly plans: Repository<NutritionPlan>,
    @InjectRepository(AuditLog) private readonly audits: Repository<AuditLog>,
  ) {}

  async export(userId: string) {
    const user = await this.users.findOneOrFail({ where: { id: userId } });
    const moods = await this.moods.find({ where: { user: { id: userId } } });
    const plans = await this.plans.find({ where: { user: { id: userId } } });
    return { user: { ...user, passwordHash: undefined }, moods, plans };
  }

  async delete(userId: string) {
    await this.audits.save(this.audits.create({ user: { id: userId } as any, action: 'GDPR_DELETE', ip: null, meta: {} }));
    await this.users.update(
      { id: userId },
      {
        isDeleted: true,
        email: `deleted_${userId}@example.invalid`,
        name: 'Deleted User',
        dob: null,
        gender: null,
        consent: {},
        passwordHash: '',
      },
    );
    return { deleted: true };
  }
}
