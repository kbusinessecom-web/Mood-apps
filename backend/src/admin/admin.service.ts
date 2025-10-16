// admin.service.ts: Liste paginée
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';

@Injectable()
export class AdminService {
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  async list(page = 1, limit = 20) {
    const [items, total] = await this.users.findAndCount({ skip: (page - 1) * limit, take: limit });
    return { items, total, page, limit };
  }
}
