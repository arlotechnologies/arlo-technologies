function httpsUrl(value: string | undefined): URL | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && !url.search && !url.hash ? url : null;
  } catch {
    return null;
  }
}

const provider = httpsUrl(process.env.NEXT_PUBLIC_ARLO_API_URL);
const rawApiUrl = provider?.toString().replace(/\/+$/, '') ?? '';

export const ARLO_ORIGIN = provider?.origin ?? '';
export const ARLO_API = rawApiUrl
  ? rawApiUrl.endsWith('/api/v1') ? rawApiUrl : `${rawApiUrl}/api/v1`
  : '';
export const ARLO_CLIENT_ID = process.env.NEXT_PUBLIC_ARLO_CLIENT_ID?.trim() ?? '';
export const isArloConfigured = Boolean(ARLO_API && ARLO_CLIENT_ID);
export const ARLO_PASSWORD_RESET_URL = isArloConfigured
  ? httpsUrl(process.env.NEXT_PUBLIC_ARLO_PASSWORD_RESET_URL)?.toString() ?? null
  : null;

export interface ArloUser {
  id: string;
  email: string;
  name?: string;
  full_name?: string;
  role?: string;
  email_verified?: boolean;
  [key: string]: unknown;
}

export interface ArloSessionResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  token_type?: string;
  user?: ArloUser;
  mfa_required?: boolean;
  challenge_token?: string;
  message?: string;
}

async function parseError(res: Response): Promise<string> {
  if (res.status >= 500) return 'Account service is temporarily unavailable. Please try again later.';
  if (!res.headers.get('content-type')?.includes('application/json')) return `Account request failed (${res.status}).`;
  const body: unknown = await res.json().catch(() => null);
  if (body && typeof body === 'object') {
    for (const field of ['detail', 'message', 'error_description', 'error']) {
      const value = (body as Record<string, unknown>)[field];
      if (typeof value === 'string' && value.length <= 240 && !/[<>]/.test(value)) return value;
    }
  }
  return `Account request failed (${res.status}).`;
}

async function arloPost<T>(path: string, body: Record<string, unknown>, accessToken?: string): Promise<T> {
  if (!isArloConfigured) throw new Error('Account access is currently unavailable. Contact Arlo for help.');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  const res = await fetch(`${ARLO_API}${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(8_000),
  }).catch(() => { throw new Error('Account service is temporarily unavailable. Please try again later.'); });
  if (!res.ok) {
    throw new Error(await parseError(res));
  }
  if (res.status === 204) {
    return {} as T;
  }
  return res.json() as Promise<T>;
}

export async function signInWithEmail(email: string, password: string): Promise<ArloSessionResponse> {
  return arloPost<ArloSessionResponse>('/auth/login', {
    public_client_id: ARLO_CLIENT_ID,
    client_id: ARLO_CLIENT_ID,
    email,
    password,
  });
}

export async function signUpWithEmail(email: string, password: string, fullName?: string): Promise<ArloSessionResponse> {
  return arloPost<ArloSessionResponse>('/auth/signup', {
    client_id: ARLO_CLIENT_ID,
    public_client_id: ARLO_CLIENT_ID,
    email,
    password,
    ...(fullName ? { full_name: fullName, name: fullName } : {}),
  });
}

export async function verifyEmailOtp(email: string, code: string): Promise<ArloSessionResponse> {
  return arloPost<ArloSessionResponse>('/auth/verify-email', {
    client_id: ARLO_CLIENT_ID,
    public_client_id: ARLO_CLIENT_ID,
    email,
    code,
  });
}

export async function verifyMfaTotp(challengeToken: string, code: string): Promise<ArloSessionResponse> {
  return arloPost<ArloSessionResponse>('/auth/mfa/verify', {
    client_id: ARLO_CLIENT_ID,
    public_client_id: ARLO_CLIENT_ID,
    challenge_token: challengeToken,
    code,
  });
}

export async function exchangeOAuthCode(code: string, codeVerifier: string, redirectUri: string): Promise<ArloSessionResponse> {
  return arloPost<ArloSessionResponse>('/auth/oauth/token', {
    client_id: ARLO_CLIENT_ID,
    public_client_id: ARLO_CLIENT_ID,
    code,
    code_verifier: codeVerifier,
    redirect_uri: redirectUri,
  });
}

export async function refreshArloSession(refreshToken: string): Promise<ArloSessionResponse> {
  return arloPost<ArloSessionResponse>('/auth/refresh', {
    client_id: ARLO_CLIENT_ID,
    public_client_id: ARLO_CLIENT_ID,
    refresh_token: refreshToken,
  });
}

export async function getCurrentUser(accessToken: string): Promise<ArloUser | null> {
  if (!isArloConfigured) return null;
  const res = await fetch(`${ARLO_API}/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  if (!res?.ok) return null;
  const data: unknown = await res.json().catch(() => null);
  if (typeof data !== 'object' || data === null) return null;
  const user = 'user' in data ? data.user : data;
  if (typeof user !== 'object' || user === null || !('id' in user) || !('email' in user)) return null;
  return typeof user.id === 'string' && user.id.length > 0 && typeof user.email === 'string' && user.email.length > 0
    ? (user as ArloUser)
    : null;
}

export async function signOutArlo(accessToken: string): Promise<void> {
  if (!isArloConfigured) return;
  await fetch(`${ARLO_API}/auth/logout`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(8_000),
  }).catch(() => {});
}

export async function persistSessionOnServer(session: ArloSessionResponse): Promise<void> {
  if (!session.access_token) {
    throw new Error('Missing access token in Arlo session response.');
  }
  const res = await fetch('/api/auth/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      access_token: session.access_token,
      refresh_token: session.refresh_token,
      expires_in: session.expires_in,
    }),
  });
  if (!res.ok) {
    throw new Error(await parseError(res));
  }
}

export async function clearServerSession(): Promise<void> {
  const response = await fetch('/api/auth/session', { method: 'DELETE' });
  if (!response.ok) throw new Error('Could not sign out. Please try again.');
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function startOAuthFlow(provider: 'google' | 'github', nextPath: string): Promise<void> {
  if (!isArloConfigured) throw new Error('Account access is currently unavailable. Contact Arlo for help.');
  const verifierBytes = new Uint8Array(32);
  const stateBytes = new Uint8Array(16);
  crypto.getRandomValues(verifierBytes);
  crypto.getRandomValues(stateBytes);

  const codeVerifier = base64UrlEncode(verifierBytes);
  const state = base64UrlEncode(stateBytes);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
  const codeChallenge = base64UrlEncode(new Uint8Array(digest));

  const redirectUri = `${window.location.origin}/auth/callback`;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `arlo_pkce_verifier=${encodeURIComponent(codeVerifier)}; Path=/; Max-Age=600; SameSite=Lax${secure}`;
  document.cookie = `arlo_oauth_state=${encodeURIComponent(state)}; Path=/; Max-Age=600; SameSite=Lax${secure}`;
  document.cookie = `arlo_oauth_next=${encodeURIComponent(nextPath)}; Path=/; Max-Age=600; SameSite=Lax${secure}`;

  const params = new URLSearchParams({
    client_id: ARLO_CLIENT_ID,
    redirect_uri: redirectUri,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    state,
  });

  window.location.href = `${ARLO_API}/auth/oauth/${provider}/authorize?${params.toString()}`;
}
