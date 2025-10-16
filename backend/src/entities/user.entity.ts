/**
 * User Entity
 * Represents a user in the system with authentication, profile, and consent tracking
 * Includes GDPR-compliant soft deletion and granular consent management
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { MoodEntry } from './mood-entry.entity';
import { NutritionPlan } from './nutrition-plan.entity';
import { Subscription } from './subscription.entity';
import { AuditLog } from './audit-log.entity';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
  PREFER_NOT_TO_SAY = 'prefer_not_to_say',
}

export interface ConsentFlags {
  healthDataCollection: boolean;
  marketingEmails: boolean;
  analyticsTracking: boolean;
  dataSharing: boolean;
  consentDate: Date;
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @Index()
  email: string;

  @Column({ nullable: true })
  @Exclude()
  passwordHash: string;

  @Column()
  name: string;

  @Column({ type: 'date', nullable: true })
  dob: Date;

  @Column({
    type: 'enum',
    enum: Gender,
    default: Gender.PREFER_NOT_TO_SAY,
  })
  gender: Gender;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Column({ type: 'jsonb', nullable: true })
  consent: ConsentFlags;

  @Column({ default: false })
  emailVerified: boolean;

  @Column({ nullable: true })
  emailVerificationToken: string;

  @Column({ nullable: true })
  @Exclude()
  refreshToken: string;

  @Column({ nullable: true })
  oauthProvider: string; // 'google' | 'apple' | null

  @Column({ nullable: true })
  oauthProviderId: string;

  @Column({ type: 'jsonb', nullable: true })
  profile: {
    goals?: string[];
    dietaryPreferences?: string[];
    allergies?: string[];
    medications?: string[];
    activityLevel?: string;
  };

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => MoodEntry, (moodEntry) => moodEntry.user)
  moodEntries: MoodEntry[];

  @OneToMany(() => NutritionPlan, (plan) => plan.user)
  nutritionPlans: NutritionPlan[];

  @OneToMany(() => Subscription, (subscription) => subscription.user)
  subscriptions: Subscription[];

  @OneToMany(() => AuditLog, (log) => log.user)
  auditLogs: AuditLog[];
}
