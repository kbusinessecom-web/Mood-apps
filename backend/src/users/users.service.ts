// users.service.ts: Accès et mise à jour des profils, anonymisation RGPD
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  async me(userId: string) {
    const { passwordHash, ...safe } = (await this.users.findOneOrFail({ where: { id: userId } })) as any;
    return safe;
  }

  async updateProfile(userId: string, data: Partial<User>) {
    await this.users.update({ id: userId }, data);
    return this.me(userId);
  }

  async anonymizeAndSoftDelete(userId: string) {
    await this.users.update(
      { id: userId },
      {
        isDeleted: true,
        email: `deleted_${userId}@example.invalid`,
        name: 'Deleted User',
        dob: null,
        gender: null,
        consent: {},
        passwordHash: '',
      },
    );
  }

  async listPaginated(page = 1, limit = 20) {
    const [items, total] = await this.users.findAndCount({ skip: (page - 1) * limit, take: limit });
    return { items, total, page, limit };
  }
}
