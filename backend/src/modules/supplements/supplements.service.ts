/**
 * Supplements Service
 * Handles supplement catalog search and retrieval
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Supplement, EvidenceLevel } from '../../entities/supplement.entity';

@Injectable()
export class SupplementsService {
  constructor(
    @InjectRepository(Supplement)
    private supplementRepository: Repository<Supplement>,
  ) {}

  async searchSupplements(query?: string, evidenceLevel?: EvidenceLevel) {
    const where: any = { isActive: true };

    if (query) {
      where.name = Like(`%${query}%`);
    }

    if (evidenceLevel) {
      where.evidenceLevel = evidenceLevel;
    }

    const supplements = await this.supplementRepository.find({
      where,
      order: { evidenceLevel: 'DESC', name: 'ASC' },
    });

    return supplements;
  }

  async getSupplementById(id: string) {
    return this.supplementRepository.findOne({ where: { id, isActive: true } });
  }

  async getSupplementsByCondition(condition: string) {
    const supplements = await this.supplementRepository
      .createQueryBuilder('supplement')
      .where('supplement.targetConditions @> :condition', {
        condition: JSON.stringify([condition]),
      })
      .andWhere('supplement.isActive = :isActive', { isActive: true })
      .orderBy('supplement.evidenceLevel', 'DESC')
      .getMany();

    return supplements;
  }
}
