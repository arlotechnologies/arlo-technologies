import { cookies } from 'next/headers';
import { getCurrentUser, refreshArloSession, type ArloUser } from '@/lib/arlo';

export const ARLO_ACCESS_COOKIE = 'arlo_access_token';
export const ARLO_REFRESH_COOKIE = 'arlo_refresh_token';
export const ARLO_PKCE_VERIFIER_COOKIE = 'arlo_pkce_verifier';
export const ARLO_OAUTH_STATE_COOKIE = 'arlo_oauth_state';
export const ARLO_OAUTH_NEXT_COOKIE = 'arlo_oauth_next';

export function sessionCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: maxAgeSeconds,
  };
}

export async function getServerArloUser(): Promise<{ user: ArloUser; accessToken: string } | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ARLO_ACCESS_COOKIE)?.value;
  if (accessToken) {
    const user = await getCurrentUser(accessToken);
    if (user) {
      return { user, accessToken };
    }
  }

  const refreshToken = cookieStore.get(ARLO_REFRESH_COOKIE)?.value;
  if (!refreshToken) {
    return null;
  }

  try {
    const refreshed = await refreshArloSession(refreshToken);
    if (!refreshed.access_token) {
      return null;
    }
    const user = refreshed.user ?? (await getCurrentUser(refreshed.access_token));
    if (!user) {
      return null;
    }
    return { user, accessToken: refreshed.access_token };
  } catch {
    return null;
  }
}
