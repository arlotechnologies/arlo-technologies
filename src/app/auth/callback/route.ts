import { NextRequest, NextResponse } from 'next/server';
import { exchangeOAuthCode, isArloConfigured } from '@/lib/arlo';
import {
  ARLO_ACCESS_COOKIE,
  ARLO_OAUTH_NEXT_COOKIE,
  ARLO_OAUTH_STATE_COOKIE,
  ARLO_PKCE_VERIFIER_COOKIE,
  ARLO_REFRESH_COOKIE,
  sessionCookieOptions,
} from '@/lib/arlo-server';

export const dynamic = 'force-dynamic';

/** Only allow same-site relative redirects (prevents open redirects). */
const safeNext = (value: string | null | undefined) =>
  value && value.startsWith('/') && !value.startsWith('//') ? value : '/account';

function clearPkceCookies(res: NextResponse) {
  res.cookies.delete(ARLO_PKCE_VERIFIER_COOKIE);
  res.cookies.delete(ARLO_OAUTH_STATE_COOKIE);
  res.cookies.delete(ARLO_OAUTH_NEXT_COOKIE);
}

/** OAuth (Google/GitHub) PKCE callback lands here with `code` and `state` to exchange for an Arlo session. */
export async function GET(req: NextRequest) {
  const { searchParams, origin } = req.nextUrl;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const oauthError = searchParams.get('error');

  const verifier = req.cookies.get(ARLO_PKCE_VERIFIER_COOKIE)?.value;
  const expectedState = req.cookies.get(ARLO_OAUTH_STATE_COOKIE)?.value;
  const next = safeNext(req.cookies.get(ARLO_OAUTH_NEXT_COOKIE)?.value ?? searchParams.get('next'));

  if (!isArloConfigured || oauthError || !code || !verifier || !state || state !== expectedState) {
    const failRes = NextResponse.redirect(`${origin}/login?error=auth`);
    clearPkceCookies(failRes);
    return failRes;
  }

  try {
    const redirectUri = `${origin}/auth/callback`;
    const session = await exchangeOAuthCode(code, verifier, redirectUri);
    if (!session.access_token) {
      throw new Error('Missing access token');
    }

    const okRes = NextResponse.redirect(`${origin}${next}`);
    clearPkceCookies(okRes);
    const accessMaxAge = typeof session.expires_in === 'number' && session.expires_in > 0 ? session.expires_in : 60 * 15;
    okRes.cookies.set(ARLO_ACCESS_COOKIE, session.access_token, sessionCookieOptions(accessMaxAge));
    if (session.refresh_token) {
      okRes.cookies.set(ARLO_REFRESH_COOKIE, session.refresh_token, sessionCookieOptions(60 * 60 * 24 * 30));
    }
    return okRes;
  } catch {
    const failRes = NextResponse.redirect(`${origin}/login?error=auth`);
    clearPkceCookies(failRes);
    return failRes;
  }
}
