// app.module.ts: Module racine NestJS, configuration Config & TypeORM, modules applicatifs
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getDataSourceOptions } from '../data-source';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { MoodModule } from '../mood/mood.module';
import { PlansModule } from '../plans/plans.module';
import { SupplementsModule } from '../supplements/supplements.module';
import { SubscriptionsModule } from '../subscriptions/subscriptions.module';
import { GdprModule } from '../gdpr/gdpr.module';
import { AdminModule } from '../admin/admin.module';
import { HealthModule } from '../health/health.module';
import { QuestionnaireModule } from '../questionnaire/questionnaire.module';
import { RedisModule } from '../auth/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({ useFactory: async () => getDataSourceOptions() }),
    RedisModule,
    AuthModule,
    UsersModule,
    MoodModule,
    PlansModule,
    SupplementsModule,
    SubscriptionsModule,
    GdprModule,
    AdminModule,
    HealthModule,
    QuestionnaireModule,
  ],
})
export class AppModule {}
