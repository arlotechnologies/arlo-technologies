export class RequestBodyError extends Error {
  constructor(readonly status: 400 | 413 | 415) {
    super('Invalid request body');
  }
}

/** Check and bound the body before parsing, even without a Content-Length header. */
export async function readJsonObject(request: Request, maxBytes: number): Promise<Record<string, unknown>> {
  if (request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase() !== 'application/json') {
    throw new RequestBodyError(415);
  }
  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (declaredLength > maxBytes) throw new RequestBodyError(413);
  const reader = request.body?.getReader();
  if (!reader) throw new RequestBodyError(400);

  let length = 0;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let json = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) {
        // Do not keep reading or wait on remote cancellation to respond.
        void reader.cancel().catch(() => undefined);
        throw new RequestBodyError(413);
      }
      json += decoder.decode(value, { stream: true });
    }
    json += decoder.decode();
    const value: unknown = JSON.parse(json);
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new RequestBodyError(400);
    return value as Record<string, unknown>;
  } catch (error) {
    if (error instanceof RequestBodyError) throw error;
    throw new RequestBodyError(400);
  } finally {
    reader.releaseLock();
  }
}
