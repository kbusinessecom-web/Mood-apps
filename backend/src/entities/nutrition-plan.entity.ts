// nutrition-plan.entity.ts: Plan nutritionnel (repas + compléments)
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, Index } from 'typeorm';
import { User } from './user.entity';

@Entity({ name: 'nutrition_plans' })
export class NutritionPlan {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (u) => u.plans, { onDelete: 'CASCADE' })
  user!: User;

  @Index()
  @Column({ type: 'int', default: 1 })
  version!: number;

  @Column({ type: 'jsonb' })
  meals!: any;

  @Column({ type: 'jsonb' })
  supplements!: any;

  @UpdateDateColumn()
  lastUpdated!: Date;

  @CreateDateColumn()
  createdAt!: Date;
}
