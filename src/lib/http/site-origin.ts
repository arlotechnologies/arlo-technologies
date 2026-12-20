import type { NextRequest } from 'next/server';

// MilesWeb terminates TLS before proxying to the internal Next.js listener.
// Only trust the two public hosts, never an arbitrary forwarded host.
export function siteOrigin(req: NextRequest) {
  const host = req.headers.get('host')?.toLowerCase();
  if (host === 'arlotechnologies.in' || host === 'www.arlotechnologies.in') {
    return 'https://' + host;
  }
  return req.nextUrl.origin;
}

export function acceptsSiteOrigin(req: NextRequest) {
  const origin = req.headers.get('origin');
  return origin === null || origin === siteOrigin(req);
}
