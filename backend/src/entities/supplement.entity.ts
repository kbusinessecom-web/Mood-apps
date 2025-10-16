/**
 * Supplement Entity
 * Catalog of supplements with evidence levels and safety information
 * No medical claims - informational purposes only with source citations
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export enum EvidenceLevel {
  HIGH = 'high', // Strong scientific evidence
  MODERATE = 'moderate', // Some scientific support
  LOW = 'low', // Limited or preliminary evidence
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

@Entity('supplements')
export class Supplement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @Index()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'jsonb' })
  ingredients: Ingredient[];

  @Column()
  dosage: string; // e.g., "1 capsule daily"

  @Column({
    type: 'enum',
    enum: EvidenceLevel,
    default: EvidenceLevel.LOW,
  })
  evidenceLevel: EvidenceLevel;

  @Column({ type: 'text', nullable: true })
  benefits: string; // Informational, not medical claims

  @Column({ type: 'text', nullable: true })
  caution: string; // Safety warnings, contraindications

  @Column({ nullable: true })
  sourceUrl: string; // Link to scientific sources

  @Column({ type: 'jsonb', nullable: true })
  targetConditions: string[]; // e.g., ['stress', 'low_energy', 'sleep']

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
