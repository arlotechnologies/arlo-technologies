import { NextResponse, type NextRequest } from 'next/server';
import { getCurrentUser, isArloConfigured, refreshArloSession } from '@/lib/arlo';
import { ARLO_ACCESS_COOKIE, ARLO_REFRESH_COOKIE, sessionCookieOptions } from '@/lib/arlo-server';

/** Authenticated pages see the renewed access token on the same request. */
export async function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith('/account')) return NextResponse.next();

  if (isArloConfigured) {
    const accessToken = request.cookies.get(ARLO_ACCESS_COOKIE)?.value;
    if (accessToken && await getCurrentUser(accessToken)) return NextResponse.next();

    const refreshToken = request.cookies.get(ARLO_REFRESH_COOKIE)?.value;
    if (refreshToken) {
      try {
        const session = await refreshArloSession(refreshToken);
        if (session.access_token && await getCurrentUser(session.access_token)) {
          request.cookies.set(ARLO_ACCESS_COOKIE, session.access_token);
          if (session.refresh_token) request.cookies.set(ARLO_REFRESH_COOKIE, session.refresh_token);
          const response = NextResponse.next({ request: { headers: new Headers(request.headers) } });
          const age = typeof session.expires_in === 'number' && Number.isFinite(session.expires_in) && session.expires_in > 0
            ? Math.max(1, Math.min(Math.floor(session.expires_in), 60 * 60))
            : 60 * 15;
          response.cookies.set(ARLO_ACCESS_COOKIE, session.access_token, sessionCookieOptions(age));
          if (session.refresh_token) {
            response.cookies.set(ARLO_REFRESH_COOKIE, session.refresh_token, sessionCookieOptions(60 * 60 * 24 * 30));
          }
          return response;
        }
      } catch {
        // Redirect to sign-in without clearing cookies on a transient provider outage.
      }
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = '/login';
  url.search = '';
  url.searchParams.set('next', request.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export const config = { matcher: ['/account/:path*'] };
