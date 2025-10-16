// subscription.entity.ts: Abonnements utilisateurs (Stripe)
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';

@Entity({ name: 'subscriptions' })
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (u) => u.subscriptions, { onDelete: 'CASCADE' })
  user!: User;

  @Column({ type: 'varchar', length: 120, nullable: true })
  stripeCustomerId!: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  stripeSubscriptionId!: string | null;

  @Column({ type: 'varchar', length: 50, default: 'premium' })
  plan!: string;

  @Column({ type: 'varchar', length: 50, default: 'inactive' })
  status!: string; // active, past_due, canceled, incomplete

  @Column({ type: 'timestamp', nullable: true })
  startDate!: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  endDate!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;
}
