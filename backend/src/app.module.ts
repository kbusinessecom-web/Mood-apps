/**
 * Root Application Module
 * Configures database, Redis, auth, and imports all feature modules
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { QuestionnaireModule } from './modules/questionnaire/questionnaire.module';
import { MoodModule } from './modules/mood/mood.module';
import { NutritionModule } from './modules/nutrition/nutrition.module';
import { SupplementsModule } from './modules/supplements/supplements.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { GdprModule } from './modules/gdpr/gdpr.module';
import { AdminModule } from './modules/admin/admin.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'postgres',
      database: process.env.DB_NAME || 'nutrition_humeur_dev',
      entities: [__dirname + '/entities/**/*.entity{.ts,.js}'],
      synchronize: process.env.NODE_ENV === 'development',
      logging: process.env.NODE_ENV === 'development',
    }),
    ScheduleModule.forRoot(),
    AuthModule,
    UsersModule,
    QuestionnaireModule,
    MoodModule,
    NutritionModule,
    SupplementsModule,
    SubscriptionsModule,
    GdprModule,
    AdminModule,
    HealthModule,
  ],
})
export class AppModule {}
