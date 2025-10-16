/**
 * GDPR Service
 * Implements GDPR right to access and right to be forgotten
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { NutritionPlan } from '../../entities/nutrition-plan.entity';
import { Subscription } from '../../entities/subscription.entity';
import { AuditLog, AuditAction } from '../../entities/audit-log.entity';

@Injectable()
export class GdprService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(MoodEntry)
    private moodEntryRepository: Repository<MoodEntry>,
    @InjectRepository(NutritionPlan)
    private nutritionPlanRepository: Repository<NutritionPlan>,
    @InjectRepository(Subscription)
    private subscriptionRepository: Repository<Subscription>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
  ) {}

  /**
   * GDPR Right to Access - Export all user data
   */
  async exportUserData(userId: string, ip?: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Gather all user data
    const moodEntries = await this.moodEntryRepository.find({
      where: { userId },
    });

    const nutritionPlans = await this.nutritionPlanRepository.find({
      where: { userId },
    });

    const subscriptions = await this.subscriptionRepository.find({
      where: { userId },
    });

    const auditLogs = await this.auditLogRepository.find({
      where: { userId },
    });

    // Sanitize sensitive data
    const { passwordHash, refreshToken, ...userData } = user;

    const exportData = {
      user: userData,
      moodEntries,
      nutritionPlans,
      subscriptions,
      auditLogs,
      exportedAt: new Date(),
      format: 'JSON',
    };

    // Audit log
    await this.createAuditLog(userId, AuditAction.DATA_EXPORTED, ip);

    return exportData;
  }

  /**
   * GDPR Right to be Forgotten - Delete user account and anonymize data
   */
  async deleteUserAccount(userId: string, ip?: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Soft delete: Mark user as deleted and anonymize
    user.isDeleted = true;
    user.deletedAt = new Date();
    user.email = `deleted_${userId}@anonymized.local`;
    user.name = 'Deleted User';
    user.passwordHash = null;
    user.refreshToken = null;
    user.oauthProviderId = null;
    user.emailVerificationToken = null;
    user.profile = null;

    await this.userRepository.save(user);

    // Anonymize related data (keep for analytics but remove PII)
    await this.moodEntryRepository.update(
      { userId },
      { note: null }, // Remove free-text notes
    );

    // Audit log
    await this.createAuditLog(userId, AuditAction.ACCOUNT_DELETED, ip);

    return {
      message: 'Account successfully deleted and data anonymized',
      deletedAt: user.deletedAt,
    };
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
