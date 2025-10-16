/**
 * Mood Module
 * Handles daily mood check-ins and mood timeline
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { AuditLog } from '../../entities/audit-log.entity';
import { MoodService } from './mood.service';
import { MoodController } from './mood.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MoodEntry, AuditLog])],
  controllers: [MoodController],
  providers: [MoodService],
})
export class MoodModule {}
