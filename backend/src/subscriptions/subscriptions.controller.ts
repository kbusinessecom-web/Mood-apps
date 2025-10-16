// subscriptions.controller.ts: POST /subscriptions/create et POST /webhooks/stripe
import { Body, Controller, Post, Req, UseGuards, Headers } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { SubscriptionsService } from './subscriptions.service';

@ApiTags('subscriptions')
@Controller()
export class SubscriptionsController {
  constructor(private readonly service: SubscriptionsService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('subscriptions/create')
  async create(@Req() req: any) {
    return this.service.createCheckout(req.user.userId);
  }

  @Post('webhooks/stripe')
  async webhook(@Req() req: any, @Headers('stripe-signature') signature?: string) {
    return this.service.handleWebhook(req.rawBody || req.body, signature);
  }
}
