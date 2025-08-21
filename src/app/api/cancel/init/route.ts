import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { randomInt } from 'crypto';
import { verifyCsrf } from '@/lib/csrf';
import { InitSchema } from '@/lib/validate';
import { discounted } from '@/lib/prices';

const MOCK_USER = '550e8400-e29b-41d4-a716-446655440001';
const DISCOUNT_MODE: 'flat-1000'|'percent-50' = 'flat-1000'; // switch to 'percent-50' if you want Figma’s $12.50

export async function POST(req: Request) {
  const csrf = req.headers.get('x-csrf') ?? '';
  if (!verifyCsrf(csrf)) return NextResponse.json({ error: 'CSRF' }, { status: 403 });

  const body = await req.json();
  const { subscriptionId: incoming } = InitSchema.parse(body);

  // Pick first active subscription if not provided
  let subscriptionId = incoming;
  if (!subscriptionId) {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('id, monthly_price')
      .eq('user_id', MOCK_USER)
      .eq('status', 'active')
      .limit(1)
      .single();
    if (error || !data) return NextResponse.json({ error: 'No active subscription' }, { status: 400 });
    subscriptionId = data.id;
  }

  // Check for prior cancellation row
  const existing = await supabase
    .from('cancellations')
    .select('*')
    .eq('user_id', MOCK_USER)
    .eq('subscription_id', subscriptionId)
    .order('created_at', { ascending: false })
    .limit(1);

  let variant: 'A'|'B';
  let cancellationId: string | undefined;

  if (existing.data && existing.data.length) {
    variant = existing.data[0].downsell_variant as 'A'|'B';
    cancellationId = existing.data[0].id;
  } else {
    variant = randomInt(0, 2) === 0 ? 'A' : 'B';
    const ins = await supabase
      .from('cancellations')
      .insert({ user_id: MOCK_USER, subscription_id: subscriptionId, downsell_variant: variant })
      .select('id')
      .single();
    if (ins.error) return NextResponse.json({ error: 'Insert failed' }, { status: 500 });
    cancellationId = ins.data?.id;
  }

  const sub = await supabase
    .from('subscriptions')
    .select('monthly_price')
    .eq('id', subscriptionId)
    .single();
  const price = sub.data?.monthly_price ?? 0;

  return NextResponse.json({
    variant,
    cancellationId,
    subscriptionId,
    priceCents: price,
    discountedCents: discounted(price, DISCOUNT_MODE)
  });
}
