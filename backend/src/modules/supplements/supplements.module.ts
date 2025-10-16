/**
 * Supplements Module
 * Manages supplement catalog and search
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Supplement } from '../../entities/supplement.entity';
import { SupplementsService } from './supplements.service';
import { SupplementsController } from './supplements.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Supplement])],
  controllers: [SupplementsController],
  providers: [SupplementsService],
})
export class SupplementsModule {}
