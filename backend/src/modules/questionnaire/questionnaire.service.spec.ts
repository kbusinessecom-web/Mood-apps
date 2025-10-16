/**
 * Unit Tests - Questionnaire Service
 * Tests PHQ-9 and WHO-5 scoring logic
 */

import { Test, TestingModule } from '@nestjs/testing';
import { QuestionnaireService } from './questionnaire.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { User } from '../../entities/user.entity';
import { AuditLog } from '../../entities/audit-log.entity';
import { NutritionPlan } from '../../entities/nutrition-plan.entity';
import { HttpModule } from '@nestjs/axios';

describe('QuestionnaireService', () => {
  let service: QuestionnaireService;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [HttpModule],
      providers: [
        QuestionnaireService,
        {
          provide: getRepositoryToken(MoodEntry),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(AuditLog),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(NutritionPlan),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<QuestionnaireService>(QuestionnaireService);
  });

  describe('PHQ-9 Scoring', () => {
    it('should calculate correct PHQ-9 score', () => {
      const answers = [0, 1, 2, 3, 1, 2, 0, 1, 2]; // Total: 12
      const score = service.calculatePHQ9Score(answers);
      expect(score).toBe(12);
    });

    it('should identify minimal depression (0-4)', () => {
      const answers = [0, 0, 1, 1, 0, 1, 0, 0, 1]; // Total: 4
      const score = service.calculatePHQ9Score(answers);
      expect(score).toBeLessThanOrEqual(4);
    });

    it('should identify severe depression (20-27)', () => {
      const answers = [3, 3, 3, 3, 3, 3, 2, 2, 3]; // Total: 25
      const score = service.calculatePHQ9Score(answers);
      expect(score).toBeGreaterThanOrEqual(20);
      expect(score).toBeLessThanOrEqual(27);
    });

    it('should throw error for invalid number of answers', () => {
      const answers = [0, 1, 2]; // Only 3 answers
      expect(() => service.calculatePHQ9Score(answers)).toThrow();
    });

    it('should throw error for out-of-range values', () => {
      const answers = [0, 1, 2, 3, 1, 2, 0, 1, 4]; // 4 is invalid
      expect(() => service.calculatePHQ9Score(answers)).toThrow();
    });
  });

  describe('WHO-5 Scoring', () => {
    it('should calculate correct WHO-5 score', () => {
      const answers = [3, 3, 3, 3, 3]; // Sum: 15, Score: 15 * 4 = 60
      const score = service.calculateWHO5Score(answers);
      expect(score).toBe(60);
    });

    it('should identify poor well-being (< 50)', () => {
      const answers = [1, 2, 2, 2, 1]; // Sum: 8, Score: 32
      const score = service.calculateWHO5Score(answers);
      expect(score).toBeLessThan(50);
    });

    it('should identify likely depression (< 28)', () => {
      const answers = [0, 1, 1, 2, 1]; // Sum: 5, Score: 20
      const score = service.calculateWHO5Score(answers);
      expect(score).toBeLessThan(28);
    });

    it('should throw error for invalid number of answers', () => {
      const answers = [1, 2, 3]; // Only 3 answers
      expect(() => service.calculateWHO5Score(answers)).toThrow();
    });

    it('should throw error for out-of-range values', () => {
      const answers = [0, 1, 2, 3, 6]; // 6 is invalid
      expect(() => service.calculateWHO5Score(answers)).toThrow();
    });
  });
});
