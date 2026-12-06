import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, signOutArlo } from '@/lib/arlo';
import { ARLO_ACCESS_COOKIE, ARLO_REFRESH_COOKIE, sessionCookieOptions } from '@/lib/arlo-server';

function isSameOriginRequest(req: NextRequest): boolean {
  return req.headers.get('origin') === req.nextUrl.origin;
}

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = (await req.json()) as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
    };

    if (!body.access_token) {
      return NextResponse.json({ error: 'Missing access_token' }, { status: 400 });
    }

    const user = await getCurrentUser(body.access_token);
    if (!user) {
      return NextResponse.json({ error: 'Invalid Arlo access token' }, { status: 401 });
    }

    const res = NextResponse.json({ user });
    const accessMaxAge = typeof body.expires_in === 'number' && body.expires_in > 0 ? body.expires_in : 60 * 15;
    res.cookies.set(ARLO_ACCESS_COOKIE, body.access_token, sessionCookieOptions(accessMaxAge));
    if (body.refresh_token) {
      res.cookies.set(ARLO_REFRESH_COOKIE, body.refresh_token, sessionCookieOptions(60 * 60 * 24 * 30));
    }
    return res;
  } catch {
    return NextResponse.json({ error: 'Failed to establish session' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const accessToken = req.cookies.get(ARLO_ACCESS_COOKIE)?.value;
  if (accessToken) {
    await signOutArlo(accessToken);
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ARLO_ACCESS_COOKIE);
  res.cookies.delete(ARLO_REFRESH_COOKIE);
  return res;
}
