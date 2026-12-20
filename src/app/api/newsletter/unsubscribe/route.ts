import { acceptsSiteOrigin, siteOrigin } from '@/lib/http/site-origin';
import { NextRequest, NextResponse } from 'next/server';
import { isUnsubscribeToken } from '@/lib/newsletter-unsubscribe';
import { formsDatabase } from '@/lib/forms/database';

export const dynamic = 'force-dynamic';

function confirmation(req: NextRequest, values: Record<string, string>) {
  const url = new URL('/newsletter/unsubscribe', siteOrigin(req));
  for (const [name, value] of Object.entries(values)) {url.searchParams.set(name, value);}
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
  if (!acceptsSiteOrigin(req)) {
    return new NextResponse(null, { status: 403, headers: { 'Cache-Control': 'no-store' } });
  }
  const wantsPage = req.headers.get('accept')?.includes('text/html');
  const reply = (status: string, code: number) => wantsPage
    ? confirmation(req, { status })
    : new NextResponse(null, { status: code, headers: { 'Cache-Control': 'no-store' } });

  if (!isUnsubscribeToken(token)) {return reply('invalid', 400);}
  const sql = formsDatabase();
  if (!sql) {return reply('unavailable', 503);}

  try {
    await sql`
      update website_forms.newsletter_subscribers
      set status = 'unsubscribed', unsubscribed_at = now()
      where unsubscribe_token = ${token} and status <> 'unsubscribed'
    `;
  } catch {
    return reply('unavailable', 503);
  }
  // Keep responses the same for nonexistent and previously unsubscribed tokens.
  return reply('processed', 204);
}
