// questionnaire.controller.ts: Endpoint POST /questionnaire/initial
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { QuestionnaireService } from './questionnaire.service';

@ApiTags('questionnaire')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('questionnaire')
export class QuestionnaireController {
  constructor(private readonly service: QuestionnaireService) {}

  @Post('initial')
  async initial(@Body() body: any) {
    return this.service.initial(body);
  }
}
