import { NextRequest, NextResponse } from 'next/server';
import { isUnsubscribeToken } from '@/lib/newsletter-unsubscribe';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

function confirmation(req: NextRequest, values: Record<string, string>) {
  const url = new URL('/newsletter/unsubscribe', req.url);
  for (const [name, value] of Object.entries(values)) url.searchParams.set(name, value);
  const response = NextResponse.redirect(url, 303);
  response.headers.set('Cache-Control', 'no-store');
  response.headers.set('Referrer-Policy', 'no-referrer');
  return response;
}

/** Clicking a footer link opens confirmation; link scanners cannot unsubscribe. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') ?? '';
  return confirmation(req, isUnsubscribeToken(token) ? { token } : { status: 'invalid' });
}

/** The browser confirmation form and one-click mail clients POST the tokenized URL. */
export async function POST(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') ?? '';
  const origin = req.headers.get('origin');
  if (origin && origin !== req.nextUrl.origin) {
    return new NextResponse(null, { status: 403, headers: { 'Cache-Control': 'no-store' } });
  }
  const wantsPage = req.headers.get('accept')?.includes('text/html');
  const reply = (status: string, code: number) => wantsPage
    ? confirmation(req, { status })
    : new NextResponse(null, { status: code, headers: { 'Cache-Control': 'no-store' } });

  if (!isUnsubscribeToken(token)) return reply('invalid', 400);
  const admin = createAdminClient();
  if (!admin) return reply('unavailable', 503);

  const { error } = await admin
    .from('newsletter_subscribers')
    .update({ status: 'unsubscribed', unsubscribed_at: new Date().toISOString() })
    .eq('unsubscribe_token', token)
    .neq('status', 'unsubscribed');
  // Keep responses the same for nonexistent and previously unsubscribed tokens.
  return error ? reply('unavailable', 503) : reply('processed', 204);
}
