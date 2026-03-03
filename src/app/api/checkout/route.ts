import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
});

const PRICE_MAP: Record<string, { amount: number; name: string }> = {
  starter: { amount: 250000, name: 'AgentForge Starter' },      // $2,500
  professional: { amount: 500000, name: 'AgentForge Professional' }, // $5,000
  enterprise: { amount: 1000000, name: 'AgentForge Enterprise' },   // $10,000
};

export async function POST(req: NextRequest) {
  try {
    const { tier, industry, email } = await req.json();
    
    if (!tier || !PRICE_MAP[tier]) {
      return NextResponse.json({ error: 'Invalid tier' }, { status: 400 });
    }

    const { amount, name } = PRICE_MAP[tier];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name,
              description: industry ? `AI Agent Team for ${industry}` : 'Custom AI Agent Team Setup',
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${req.nextUrl.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.nextUrl.origin}/#pricing`,
      customer_email: email,
      metadata: {
        tier,
        industry: industry || 'general',
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
