// mood.module.ts: Enregistrement et timeline des humeurs
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoodEntry } from '../entities/mood-entry.entity';
import { User } from '../entities/user.entity';
import { MoodService } from './mood.service';
import { MoodController } from './mood.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MoodEntry, User])],
  controllers: [MoodController],
  providers: [MoodService],
})
export class MoodModule {}
