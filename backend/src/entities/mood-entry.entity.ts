/**
 * MoodEntry Entity
 * Stores daily mood check-ins including PHQ-9 and WHO-5 scores
 * Used for tracking mental health trends over time
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';

@Entity('mood_entries')
@Index(['userId', 'date'])
export class MoodEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'date' })
  @Index()
  date: Date;

  @Column({ type: 'int', nullable: true })
  phq9Score: number; // 0-27, scores ≥20 indicate severe depression

  @Column({ type: 'int', nullable: true })
  who5Score: number; // 0-100, scores <50 suggest poor well-being

  @Column({ type: 'int', nullable: true })
  energy: number; // 0-10 scale

  @Column({ type: 'int', nullable: true })
  stress: number; // 0-10 scale

  @Column({ type: 'text', nullable: true })
  note: string;

  @Column({ type: 'jsonb', nullable: true })
  phq9Answers: number[]; // Store individual PHQ-9 responses (9 questions, 0-3 each)

  @Column({ type: 'jsonb', nullable: true })
  who5Answers: number[]; // Store individual WHO-5 responses (5 questions, 0-5 each)

  @Column({ default: false })
  criticalAlert: boolean; // Flag if PHQ-9 score indicates critical condition

  @CreateDateColumn()
  createdAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.moodEntries, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;
}
