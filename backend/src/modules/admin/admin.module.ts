/**
 * Admin Module
 * Admin-only endpoints for user management and monitoring
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { AuditLog } from '../../entities/audit-log.entity';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, MoodEntry, AuditLog])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
