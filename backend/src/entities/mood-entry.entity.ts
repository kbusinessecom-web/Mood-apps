// mood-entry.entity.ts: Entrée d'humeur quotidienne
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, Index } from 'typeorm';
import { User } from './user.entity';

@Entity({ name: 'mood_entries' })
export class MoodEntry {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (u) => u.moods, { onDelete: 'CASCADE' })
  user!: User;

  @Index()
  @Column({ type: 'date' })
  date!: string;

  @Column({ type: 'int', nullable: true })
  phq9_score!: number | null;

  @Column({ type: 'int', nullable: true })
  who5_score!: number | null;

  @Column({ type: 'int', nullable: true })
  energy!: number | null; // 0-10

  @Column({ type: 'int', nullable: true })
  stress!: number | null; // 0-10

  @Column({ type: 'text', nullable: true })
  note!: string | null;

  @CreateDateColumn()
  createdAt!: Date;
}
