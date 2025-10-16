// supplement.entity.ts: Catalogue des compléments
import { Column, Entity, PrimaryGeneratedColumn, Index } from 'typeorm';

export type EvidenceLevel = 'high' | 'moderate' | 'low';

@Entity({ name: 'supplements' })
export class Supplement {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 200 })
  name!: string;

  @Column({ type: 'jsonb', nullable: true })
  ingredients!: any;

  @Column({ type: 'varchar', length: 200, nullable: true })
  dosage!: string | null;

  @Column({ type: 'varchar', length: 20 })
  evidence_level!: EvidenceLevel;

  @Column({ type: 'text', nullable: true })
  caution!: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  sourceUrl!: string | null;
}
