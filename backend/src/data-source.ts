// data-source.ts: Configuration TypeORM (DataSource) basée sur variables d'environnement
import { DataSource, DataSourceOptions } from 'typeorm';
import { User } from './entities/user.entity';
import { MoodEntry } from './entities/mood-entry.entity';
import { NutritionPlan } from './entities/nutrition-plan.entity';
import { Supplement } from './entities/supplement.entity';
import { Subscription } from './entities/subscription.entity';
import { AuditLog } from './entities/audit-log.entity';

export function getDataSourceOptions(): DataSourceOptions {
  return {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'postgres',
    database: process.env.DB_NAME || 'nutrition_humeur_dev',
    entities: [User, MoodEntry, NutritionPlan, Supplement, Subscription, AuditLog],
    synchronize: true, // NOTE: For dev only. Use migrations in prod.
    logging: false,
  };
}

export const AppDataSource = new DataSource(getDataSourceOptions());
