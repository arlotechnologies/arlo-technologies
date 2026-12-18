import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { type NextRequest, NextResponse } from 'next/server';
import { getPublicMedia, parseMediaRange, resolveMediaRange } from '@/lib/publicMedia';

export const runtime = 'nodejs';

function createMediaClient(): S3Client | null {
  const accountId = process.env.R2_ACCOUNT_ID;
  const endpoint = process.env.R2_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : undefined);
  const accessKeyId = process.env.R2_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY;
  if (!endpoint || !accessKeyId || !secretAccessKey) return null;
  return new S3Client({ region: 'auto', endpoint, credentials: { accessKeyId, secretAccessKey } });
}

const mediaError = (status: number, message: string, headers?: HeadersInit) =>
  NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

const mediaHeaders = (contentType: string) => ({
  'Content-Type': contentType,
  'Accept-Ranges': 'bytes',
  'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
  'X-Content-Type-Options': 'nosniff',
});

async function getBundledMedia(filename: string) {
  const publicDir = path.resolve(process.cwd(), 'public', 'portfolio', 'web-bg');
  try {
    const [directory, file] = await Promise.all([
      realpath(/* turbopackIgnore: true */ publicDir),
      realpath(/* turbopackIgnore: true */ path.join(publicDir, filename)),
    ]);
    const relative = path.relative(directory, file);
    if (!relative || path.isAbsolute(relative) || relative.startsWith(`..${path.sep}`) || relative === '..') return null;
    const details = await stat(/* turbopackIgnore: true */ file);
    return details.isFile() ? { file, size: details.size } : null;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ key: string[] }> }) {
  const media = getPublicMedia((await params).key);
  if (!media) return mediaError(404, 'Media not found.');

  const rangeValue = req.headers.get('range');
  const range = rangeValue ? parseMediaRange(rangeValue) : null;
  if (rangeValue && !range) return mediaError(416, 'Requested media range is not supported.');

  const headers = mediaHeaders(media.contentType);
  const bundled = await getBundledMedia(media.filename);
  if (bundled) {
    const selected = range ? resolveMediaRange(range, bundled.size) : null;
    if (range && !selected) {
      return mediaError(416, 'Requested media range is not available.', { 'Content-Range': `bytes */${bundled.size}` });
    }
    const stream = Readable.toWeb(
      createReadStream(/* turbopackIgnore: true */ bundled.file, selected ?? undefined),
    ) as unknown as ReadableStream<Uint8Array>;
    return new Response(stream, {
      status: selected ? 206 : 200,
      headers: selected ? {
        ...headers,
        'Content-Length': String(selected.end - selected.start + 1),
        'Content-Range': `bytes ${selected.start}-${selected.end}/${bundled.size}`,
      } : { ...headers, 'Content-Length': String(bundled.size) },
    });
  }

  const client = createMediaClient();
  if (!client) return mediaError(503, 'Media storage is temporarily unavailable.');
  const bucket = process.env.R2_BUCKET_NAME || 'arlo-technologies';
  const names = new Set([media.filename, media.filename.replaceAll(' ', '%20'), encodeURIComponent(media.filename)]);
  const keys = [...names].flatMap((name) => [`portfolio/web-bg/${name}`, `web-bg/${name}`]);
  for (const key of keys) {
    try {
      const object = await client.send(
        new GetObjectCommand({ Bucket: bucket, Key: key, Range: rangeValue ?? undefined }),
        { abortSignal: req.signal },
      );
      if (!object.Body) return mediaError(404, 'Media not found.');
      return new Response(object.Body.transformToWebStream(), {
        status: object.ContentRange ? 206 : 200,
        headers: {
          ...headers,
          ...(object.ContentLength !== undefined && { 'Content-Length': String(object.ContentLength) }),
          ...(object.ContentRange && { 'Content-Range': object.ContentRange }),
        },
      });
    } catch (caught) {
      const error = caught as { name?: string; $metadata?: { httpStatusCode?: number } };
      if (error.$metadata?.httpStatusCode === 404 || error.name === 'NoSuchKey' || error.name === 'NotFound') continue;
      if (error.$metadata?.httpStatusCode === 416 || error.name === 'InvalidRange') {
        return mediaError(416, 'Requested media range is not available.');
      }
      return mediaError(503, 'Media storage is temporarily unavailable.');
    }
  }
  return mediaError(404, 'Media not found.');
}
