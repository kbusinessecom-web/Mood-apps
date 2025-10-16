/**
 * Questionnaire Controller
 * Handles initial questionnaire submission and scoring
 */

import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { QuestionnaireService } from './questionnaire.service';
import { InitialQuestionnaireDto } from './dto/initial-questionnaire.dto';
import { Request } from 'express';

@ApiTags('questionnaire')
@Controller('questionnaire')
export class QuestionnaireController {
  constructor(private questionnaireService: QuestionnaireService) {}

  @Post('initial')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Submit initial questionnaire (PHQ-9 + WHO-5)',
    description:
      'Processes mental health questionnaire, calculates scores, triggers alerts if critical, and generates personalized nutrition plan via ML service',
  })
  async submitInitialQuestionnaire(
    @Body() dto: InitialQuestionnaireDto,
    @Req() req: any,
  ) {
    const userId = req.user.id;
    const ip = req.ip;
    return this.questionnaireService.processInitialQuestionnaire(dto, userId, ip);
  }
}
