/**
 * Main Application Entry Point
 * Bootstraps NestJS application with security, validation, and Swagger documentation
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import * as compression from 'compression';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Security middleware
  app.use(helmet());
  app.use(compression());

  // CORS configuration
  app.enableCors({
    origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:5173', 'http://localhost:19000'],
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // API prefix
  app.setGlobalPrefix('api/v1');

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Nutrition & Humeur API')
    .setDescription(
      'API for mental health and nutrition tracking platform. ' +
      'IMPORTANT: All recommendations are informational only and do not replace medical advice.',
    )
    .setVersion('1.0')
    .addTag('auth', 'Authentication endpoints')
    .addTag('users', 'User management')
    .addTag('questionnaire', 'Mental health questionnaires (PHQ-9, WHO-5)')
    .addTag('mood', 'Mood tracking')
    .addTag('nutrition', 'Nutrition plans')
    .addTag('supplements', 'Supplement catalog')
    .addTag('subscriptions', 'Payment and subscriptions')
    .addTag('gdpr', 'GDPR compliance endpoints')
    .addTag('admin', 'Admin operations')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 4000;
  await app.listen(port);

  console.log(`🚀 Application running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api/docs`);
  console.log(`⚕️  DISCLAIMER: This app provides informational content only, not medical advice`);
}

bootstrap();
