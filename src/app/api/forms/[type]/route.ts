/* eslint-disable no-console */
import { createHmac } from 'node:crypto';
import { getOpenCareerPositions } from '@/utils/careerOpenings';
import { readJsonObject, RequestBodyError } from '@/lib/http/read-json-object';
import { acceptsSiteOrigin } from '@/lib/http/site-origin';
import { NextRequest, NextResponse } from 'next/server';
import { FORM_TYPES, FormType, limits, normalizers, schemas, tables } from '@/lib/forms/schemas';
import { getServerArloUser } from '@/lib/arlo-server';
import { formsDatabase, insertFormRow } from '@/lib/forms/database';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 20_000;

const json = (body: Record<string, unknown>, status = 200, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

const clientIp = (req: NextRequest) =>
  req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';

/** Salted hash so abuse can be tracked without storing raw IP addresses. */
const hashIp = (ip: string, salt: string) =>
  createHmac('sha256', salt)
    .update(ip)
    .digest('hex')
    .slice(0, 32);

export async function POST(req: NextRequest, { params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (!(FORM_TYPES as readonly string[]).includes(type)) {
    return json({ ok: false, error: 'Unknown form.' }, 404);
  }
  const formType = type as FormType;

  if (!acceptsSiteOrigin(req)) {
    return json({ ok: false, error: 'Forbidden.' }, 403);
  }

  const sql = formsDatabase();
  const rateLimitSalt = process.env.RATE_LIMIT_SALT?.trim();
  if (!sql || !rateLimitSalt) {
    return json({ ok: false, error: 'Online forms are temporarily unavailable. Please use the email address on our Contact page.' }, 503);
  }

  let raw: Record<string, unknown>;
  try {
    raw = await readJsonObject(req, MAX_BODY_BYTES);
  } catch (error) {
    const status = error instanceof RequestBodyError ? error.status : 400;
    const detail = status === 413 ? 'Request too large.' : status === 415 ? 'Expected a JSON request.' : 'Invalid request.';
    return json({ ok: false, error: detail }, status);
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success, store nothing.
  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return json({ ok: true });
  }

  const ipHash = hashIp(clientIp(req), rateLimitSalt);
  const [max, windowSeconds] = limits[formType];
  let allowed: boolean;
  try {
    const [rateLimit] = await sql`select website_forms.check_rate_limit(${formType + ':' + ipHash}, ${max}, ${windowSeconds}) as allowed`;
    allowed = rateLimit?.allowed === true;
  } catch {
    console.error('Form database rate-limit check failed');
    return json({ ok: false, error: 'Service temporarily unavailable.' }, 503);
  }
  if (allowed !== true) {
    return json({ ok: false, error: 'Too many requests. Please try again later.' }, 429, {
      'Retry-After': String(windowSeconds),
    });
  }

  const result = schemas[formType].safeParse(normalizers[formType](raw));
  if (!result.success) {
    const fields = Object.fromEntries(result.error.issues.map((i) => [String(i.path[0] ?? 'form'), i.message]));
    return json({ ok: false, error: 'Please check the highlighted fields.', fields }, 422);
  }

  if (formType === 'career') {
    const position = 'position' in result.data ? result.data.position : null;
    if (!position || !getOpenCareerPositions().some((opening) => opening.title === position)) {
      return json({ ok: false, error: 'This position is not currently open.' }, 409);
    }
  }

  const base = { ...result.data, ip_hash: ipHash };

  try {
    if (formType === 'newsletter') {
      const { email } = result.data;
      const source = 'source' in result.data ? result.data.source : undefined;
      await sql`
        insert into website_forms.newsletter_subscribers (email, source, ip_hash)
        values (${email}, coalesce(${source ?? null}, 'website'), ${ipHash})
        on conflict (email) do update
        set source = excluded.source, ip_hash = excluded.ip_hash,
            status = 'subscribed', unsubscribed_at = null, subscribed_at = now()
      `;
    } else {
      const session = await getServerArloUser().catch(() => null);
      const row = { ...base, user_id: session?.user.id ?? null };
      await insertFormRow(
        sql,
        tables[formType],
        formType === 'comment' ? row : { ...row, user_agent: req.headers.get('user-agent')?.slice(0, 300) ?? null },
      );
    }
  } catch {
    console.error('Form database write failed', formType);
    const error = formType === 'newsletter'
      ? 'Could not subscribe. Please try again.'
      : 'Could not save your submission. Please try again.';
    return json({ ok: false, error }, 500);
  }

  return json({ ok: true });
}
