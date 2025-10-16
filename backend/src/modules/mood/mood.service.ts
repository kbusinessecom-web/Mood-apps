/**
 * Mood Service
 * Manages daily mood entries and timeline retrieval
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { AuditLog, AuditAction } from '../../entities/audit-log.entity';
import { CreateMoodEntryDto } from './dto/create-mood-entry.dto';

@Injectable()
export class MoodService {
  constructor(
    @InjectRepository(MoodEntry)
    private moodEntryRepository: Repository<MoodEntry>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
  ) {}

  async createMoodEntry(dto: CreateMoodEntryDto, userId: string, ip?: string) {
    const moodEntry = this.moodEntryRepository.create({
      userId,
      date: dto.date || new Date(),
      phq9Score: dto.phq9Score,
      who5Score: dto.who5Score,
      energy: dto.energy,
      stress: dto.stress,
      note: dto.note,
    });

    const saved = await this.moodEntryRepository.save(moodEntry);

    // Audit log
    await this.createAuditLog(userId, AuditAction.MOOD_ENTRY_CREATED, ip, {
      moodEntryId: saved.id,
      date: saved.date,
    });

    return saved;
  }

  async getMoodTimeline(userId: string, from?: string, to?: string) {
    const query: any = { userId };

    if (from && to) {
      query.date = Between(new Date(from), new Date(to));
    }

    const entries = await this.moodEntryRepository.find({
      where: query,
      order: { date: 'DESC' },
    });

    return entries;
  }

  async getMoodStats(userId: string, days: number = 30) {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - days);

    const entries = await this.moodEntryRepository.find({
      where: {
        userId,
        date: Between(fromDate, new Date()) as any,
      },
      order: { date: 'ASC' },
    });

    if (entries.length === 0) {
      return { averages: null, trend: null, entries: [] };
    }

    const avgPHQ9 =
      entries.reduce((sum, e) => sum + (e.phq9Score || 0), 0) / entries.length;
    const avgWHO5 =
      entries.reduce((sum, e) => sum + (e.who5Score || 0), 0) / entries.length;
    const avgEnergy =
      entries.reduce((sum, e) => sum + (e.energy || 0), 0) / entries.length;
    const avgStress =
      entries.reduce((sum, e) => sum + (e.stress || 0), 0) / entries.length;

    return {
      averages: {
        phq9: Math.round(avgPHQ9 * 10) / 10,
        who5: Math.round(avgWHO5 * 10) / 10,
        energy: Math.round(avgEnergy * 10) / 10,
        stress: Math.round(avgStress * 10) / 10,
      },
      trend: this.calculateTrend(entries),
      entries,
    };
  }

  private calculateTrend(entries: MoodEntry[]) {
    if (entries.length < 2) return 'stable';

    const firstHalf = entries.slice(0, Math.floor(entries.length / 2));
    const secondHalf = entries.slice(Math.floor(entries.length / 2));

    const avgFirst =
      firstHalf.reduce((sum, e) => sum + (e.who5Score || 0), 0) /
      firstHalf.length;
    const avgSecond =
      secondHalf.reduce((sum, e) => sum + (e.who5Score || 0), 0) /
      secondHalf.length;

    if (avgSecond > avgFirst + 5) return 'improving';
    if (avgSecond < avgFirst - 5) return 'declining';
    return 'stable';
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
