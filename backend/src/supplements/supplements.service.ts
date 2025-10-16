// supplements.service.ts: Recherche simple sur nom/ingrédients
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Supplement } from '../entities/supplement.entity';

@Injectable()
export class SupplementsService {
  constructor(@InjectRepository(Supplement) private readonly repo: Repository<Supplement>) {}

  async search(query: string, filters?: any) {
    const where = query
      ? [
          { name: ILike(`%${query}%`) },
          // ingredients is jsonb; simple name search only for MVP
        ]
      : {};
    const items = await this.repo.find({ where });
    return items.filter((s) => (filters?.evidence_level ? s.evidence_level === filters.evidence_level : true));
  }
}
