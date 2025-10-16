/**
 * Users Service
 * Handles user profile management and consent updates
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { AuditLog, AuditAction } from '../../entities/audit-log.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdateConsentDto } from './dto/update-consent.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
  ) {}

  async getProfile(userId: string) {
    const user = await this.usersRepository.findOne({
      where: { id: userId, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const { passwordHash, refreshToken, ...profile } = user;
    return profile;
  }

  async updateProfile(userId: string, dto: UpdateProfileDto, ip?: string) {
    const user = await this.usersRepository.findOne({
      where: { id: userId, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Update profile fields
    if (dto.name) user.name = dto.name;
    if (dto.dob) user.dob = dto.dob;
    if (dto.gender) user.gender = dto.gender;
    
    // Update nested profile object
    user.profile = {
      ...user.profile,
      ...dto.profile,
    };

    await this.usersRepository.save(user);

    // Audit log
    await this.createAuditLog(userId, AuditAction.EMAIL_CHANGED, ip, {
      updated: Object.keys(dto),
    });

    const { passwordHash, refreshToken, ...profile } = user;
    return profile;
  }

  async updateConsent(userId: string, dto: UpdateConsentDto, ip?: string) {
    const user = await this.usersRepository.findOne({
      where: { id: userId, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.consent = {
      ...user.consent,
      ...dto,
      consentDate: new Date(),
    };

    await this.usersRepository.save(user);

    // Audit log
    await this.createAuditLog(userId, AuditAction.CONSENT_UPDATED, ip, {
      consent: dto,
    });

    return { consent: user.consent };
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
