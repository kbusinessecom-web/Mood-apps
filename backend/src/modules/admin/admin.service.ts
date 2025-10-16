/**
 * Admin Service
 * Administrative functions for user and system management
 */

import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../../entities/user.entity';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { AuditLog } from '../../entities/audit-log.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(MoodEntry)
    private moodEntryRepository: Repository<MoodEntry>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
  ) {}

  async getUsers(page: number = 1, limit: number = 20, adminUser: User) {
    if (adminUser.role !== UserRole.ADMIN) {
      throw new ForbiddenException('Admin access required');
    }

    const [users, total] = await this.userRepository.findAndCount({
      where: { isDeleted: false },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      users: users.map(({ passwordHash, refreshToken, ...user }) => user),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getCriticalAlerts(adminUser: User) {
    if (adminUser.role !== UserRole.ADMIN) {
      throw new ForbiddenException('Admin access required');
    }

    const criticalMoods = await this.moodEntryRepository.find({
      where: { criticalAlert: true },
      order: { createdAt: 'DESC' },
      take: 50,
      relations: ['user'],
    });

    return criticalMoods.map((mood) => ({
      id: mood.id,
      userId: mood.userId,
      userName: mood.user?.name || 'Unknown',
      userEmail: mood.user?.email,
      phq9Score: mood.phq9Score,
      date: mood.date,
      createdAt: mood.createdAt,
    }));
  }

  async getDashboardStats(adminUser: User) {
    if (adminUser.role !== UserRole.ADMIN) {
      throw new ForbiddenException('Admin access required');
    }

    const totalUsers = await this.userRepository.count({
      where: { isDeleted: false },
    });

    const totalMoodEntries = await this.moodEntryRepository.count();

    const criticalAlertsCount = await this.moodEntryRepository.count({
      where: { criticalAlert: true },
    });

    const recentActivity = await this.auditLogRepository.find({
      order: { createdAt: 'DESC' },
      take: 10,
    });

    return {
      totalUsers,
      totalMoodEntries,
      criticalAlertsCount,
      recentActivity,
    };
  }
}
