// mood.service.ts: Logique pour créer et récupérer des entrées d'humeur
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { MoodEntry } from '../entities/mood-entry.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class MoodService {
  constructor(
    @InjectRepository(MoodEntry) private readonly moods: Repository<MoodEntry>,
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  async create(userId: string, data: Partial<MoodEntry>) {
    const user = await this.users.findOneOrFail({ where: { id: userId } });
    const entry = this.moods.create({ ...data, user });
    return this.moods.save(entry);
  }

  async timeline(userId: string, from?: string, to?: string) {
    const where: any = { user: { id: userId } };
    if (from && to) where.date = Between(from, to);
    return this.moods.find({ where, order: { date: 'ASC' } });
  }
}
