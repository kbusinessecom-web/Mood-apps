/**
 * Supplements Controller
 * Endpoints for supplement catalog search
 */

import { Controller, Get, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { SupplementsService } from './supplements.service';
import { EvidenceLevel } from '../../entities/supplement.entity';

@ApiTags('supplements')
@Controller('supplements')
export class SupplementsController {
  constructor(private supplementsService: SupplementsService) {}

  @Get('search')
  @ApiOperation({ summary: 'Search supplements' })
  @ApiQuery({ name: 'q', required: false })
  @ApiQuery({ name: 'evidenceLevel', required: false, enum: EvidenceLevel })
  async searchSupplements(
    @Query('q') query: string,
    @Query('evidenceLevel') evidenceLevel: EvidenceLevel,
  ) {
    return this.supplementsService.searchSupplements(query, evidenceLevel);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get supplement by ID' })
  async getSupplementById(@Param('id') id: string) {
    return this.supplementsService.getSupplementById(id);
  }

  @Get('condition/:condition')
  @ApiOperation({ summary: 'Get supplements by target condition' })
  async getSupplementsByCondition(@Param('condition') condition: string) {
    return this.supplementsService.getSupplementsByCondition(condition);
  }
}
