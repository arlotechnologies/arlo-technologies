/** A local navigation target shared by the browser forms and the OAuth callback. */
export function safeAuthNext(value?: string | null): string {
  const fallback = '/account';
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return fallback;
  if ([...value].some((character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127)) return fallback;
  try {
    const origin = 'https://local.invalid';
    const target = new URL(value, origin);
    return target.origin === origin ? target.pathname + target.search + target.hash : fallback;
  } catch {
    return fallback;
  }
}
