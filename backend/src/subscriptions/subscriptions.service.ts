// subscriptions.service.ts: Crée sessions Checkout et gère webhooks Stripe
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscription } from '../entities/subscription.entity';
import Stripe from 'stripe';

@Injectable()
export class SubscriptionsService {
  private stripe: Stripe;
  constructor(@InjectRepository(Subscription) private readonly repo: Repository<Subscription>) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_xxx', { apiVersion: '2024-06-20' as any });
  }

  async createCheckout(userId: string) {
    const session = await this.stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: { name: 'Premium Nutrition & Humeur' },
            unit_amount: 990,
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
      ],
      success_url: 'http://localhost:5173/success',
      cancel_url: 'http://localhost:5173/cancel',
      metadata: { userId },
    });
    return { url: session.url };
  }

  async handleWebhook(rawBody: Buffer, signature: string | undefined) {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';
    let event: Stripe.Event;
    try {
      event = this.stripe.webhooks.constructEvent(rawBody, signature as string, webhookSecret);
    } catch (err) {
      throw new Error('Invalid Stripe signature');
    }
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = (session.metadata?.userId as string) || '';
      const sub = this.repo.create({ user: { id: userId } as any, status: 'active', startDate: new Date(), plan: 'premium', stripeCustomerId: session.customer as string, stripeSubscriptionId: session.subscription as string });
      await this.repo.save(sub);
    }
    return { received: true };
  }
}
