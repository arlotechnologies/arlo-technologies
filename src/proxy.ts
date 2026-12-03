import { NextResponse, type NextRequest } from 'next/server';
import { getCurrentUser, isArloConfigured, refreshArloSession } from '@/lib/arlo';
import { ARLO_ACCESS_COOKIE, ARLO_REFRESH_COOKIE, sessionCookieOptions } from '@/lib/arlo-server';

/** Validates/refreshes the Arlo Auth session cookie and gates /account behind login. */
export async function proxy(request: NextRequest) {
  if (!isArloConfigured) {
    return NextResponse.next();
  }

  const response = NextResponse.next({ request });
  const accessToken = request.cookies.get(ARLO_ACCESS_COOKIE)?.value;
  const refreshToken = request.cookies.get(ARLO_REFRESH_COOKIE)?.value;

  let isAuthenticated = false;

  if (accessToken) {
    const user = await getCurrentUser(accessToken);
    if (user) {
      isAuthenticated = true;
    }
  }

  if (!isAuthenticated && refreshToken) {
    try {
      const refreshed = await refreshArloSession(refreshToken);
      if (refreshed.access_token) {
        isAuthenticated = true;
        const accessMaxAge =
          typeof refreshed.expires_in === 'number' && refreshed.expires_in > 0 ? refreshed.expires_in : 60 * 15;
        response.cookies.set(ARLO_ACCESS_COOKIE, refreshed.access_token, sessionCookieOptions(accessMaxAge));
        if (refreshed.refresh_token) {
          response.cookies.set(ARLO_REFRESH_COOKIE, refreshed.refresh_token, sessionCookieOptions(60 * 60 * 24 * 30));
        }
      }
    } catch {
      response.cookies.delete(ARLO_ACCESS_COOKIE);
      response.cookies.delete(ARLO_REFRESH_COOKIE);
    }
  }

  if (!isAuthenticated && request.nextUrl.pathname.startsWith('/account')) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  // Only run where auth matters; static assets, images and the R2 media route skip it.
  matcher: ['/account/:path*', '/login', '/signup', '/auth/:path*'],
};
