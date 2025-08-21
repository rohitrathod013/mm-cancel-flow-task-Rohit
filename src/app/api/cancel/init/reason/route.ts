import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { verifyCsrf } from '@/lib/csrf';
import { ReasonSchema } from '@/lib/validate';

const MOCK_USER = '550e8400-e29b-41d4-a716-446655440001';

export async function POST(req: Request) {
  if (!verifyCsrf(req.headers.get('x-csrf') ?? '')) return NextResponse.json({ error: 'CSRF' }, { status: 403 });
  const { cancellationId, subscriptionId, reason } = ReasonSchema.parse(await req.json());

  const up1 = await supabase
    .from('cancellations')
    .update({ reason })
    .eq('id', cancellationId)
    .eq('user_id', MOCK_USER);
  if (up1.error) return NextResponse.json({ error: 'Cancel update failed' }, { status: 500 });

  const up2 = await supabase
    .from('subscriptions')
    .update({ status: 'pending_cancellation' })
    .eq('id', subscriptionId)
    .eq('user_id', MOCK_USER);
  if (up2.error) return NextResponse.json({ error: 'Subscription update failed' }, { status: 500 });

  return NextResponse.json({ ok: true });
}
