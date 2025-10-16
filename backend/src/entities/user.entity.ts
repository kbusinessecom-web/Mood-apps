// user.entity.ts: Entité User (TypeORM)
import { BeforeInsert, BeforeUpdate, Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { MoodEntry } from './mood-entry.entity';
import { NutritionPlan } from './nutrition-plan.entity';
import { Subscription } from './subscription.entity';
import * as bcrypt from 'bcryptjs';

export type UserRole = 'user' | 'admin';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255 })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  passwordHash!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'date', nullable: true })
  dob!: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  gender!: string | null;

  @Column({ type: 'varchar', length: 20, default: 'user' })
  role!: UserRole;

  @Column({ type: 'boolean', default: false })
  isDeleted!: boolean;

  @Column({ type: 'jsonb', nullable: true })
  consent!: Record<string, boolean> | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => MoodEntry, (m) => m.user)
  moods!: MoodEntry[];

  @OneToMany(() => NutritionPlan, (p) => p.user)
  plans!: NutritionPlan[];

  @OneToMany(() => Subscription, (s) => s.user)
  subscriptions!: Subscription[];

  async setPassword(plain: string): Promise<void> {
    const salt = await bcrypt.genSalt(10);
    this.passwordHash = await bcrypt.hash(plain, salt);
  }

  async comparePassword(plain: string): Promise<boolean> {
    return bcrypt.compare(plain, this.passwordHash);
  }

  @BeforeInsert()
  @BeforeUpdate()
  normalizeEmail() {
    if (this.email) this.email = this.email.toLowerCase();
  }
}
