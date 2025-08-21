import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { verifyCsrf } from '@/lib/csrf';
import { AcceptSchema } from '@/lib/validate';

const MOCK_USER = '550e8400-e29b-41d4-a716-446655440001';

export async function POST(req: Request) {
  if (!verifyCsrf(req.headers.get('x-csrf') ?? '')) return NextResponse.json({ error: 'CSRF' }, { status: 403 });
  const { cancellationId } = AcceptSchema.parse(await req.json());

  const { error } = await supabase
    .from('cancellations')
    .update({ accepted_downsell: true })
    .eq('id', cancellationId)
    .eq('user_id', MOCK_USER);
  if (error) return NextResponse.json({ error: 'Update failed' }, { status: 500 });

  return NextResponse.json({ ok: true });
}
