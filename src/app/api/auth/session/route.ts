import { siteOrigin } from '@/lib/http/site-origin';
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, isArloConfigured, signOutArlo } from '@/lib/arlo';
import { ARLO_ACCESS_COOKIE, ARLO_REFRESH_COOKIE, sessionCookieOptions } from '@/lib/arlo-server';
import { readJsonObject, RequestBodyError } from '@/lib/http/read-json-object';

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

function isSameOriginRequest(req: NextRequest): boolean {
  return req.headers.get('origin') === siteOrigin(req);
}

const isToken = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value.length <= 4_000;

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {return json({ error: 'Forbidden' }, 403);}
  if (!isArloConfigured) {return json({ error: 'Account access is currently unavailable.' }, 503);}

  let body: Record<string, unknown>;
  try {
    body = await readJsonObject(req, 12_000);
  } catch (error) {
    return json({ error: 'Invalid session request' }, error instanceof RequestBodyError ? error.status : 400);
  }
  const accessToken = body.access_token;
  const refreshToken = body.refresh_token;
  if (!isToken(accessToken) || (refreshToken !== undefined && refreshToken !== null && !isToken(refreshToken))) {
    return json({ error: 'Invalid session data' }, 400);
  }

  const user = await getCurrentUser(accessToken);
  if (!user) {return json({ error: 'Could not verify the Arlo session' }, 401);}

  const response = json({ ok: true });
  const age = typeof body.expires_in === 'number' && Number.isFinite(body.expires_in) && body.expires_in > 0
    ? Math.max(1, Math.min(Math.floor(body.expires_in), 60 * 60))
    : 60 * 15;
  response.cookies.set(ARLO_ACCESS_COOKIE, accessToken, sessionCookieOptions(age));
  if (refreshToken) {response.cookies.set(ARLO_REFRESH_COOKIE, refreshToken, sessionCookieOptions(60 * 60 * 24 * 30));}
  else {response.cookies.delete(ARLO_REFRESH_COOKIE);}
  return response;
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginRequest(req)) {return json({ error: 'Forbidden' }, 403);}
  const token = req.cookies.get(ARLO_ACCESS_COOKIE)?.value;
  if (token) {await signOutArlo(token);}
  const response = json({ ok: true });
  response.cookies.delete(ARLO_ACCESS_COOKIE);
  response.cookies.delete(ARLO_REFRESH_COOKIE);
  return response;
}
