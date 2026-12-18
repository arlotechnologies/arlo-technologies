const publicImages = new Set([
  "Futuristic Humanoid Robot.png",
  "Futuristic Portrait.png",
  "Futuristic Prism Art.png",
  "Futuristic Prism Art (1).png",
  "file_000000009a1882118e2c24ee70d92682.png",
  "file_00000000c6f082118953de0089ea83ba.png",
  "Dither Gradient - 07.png",
  "Godrays - 01.jpg",
  "Hero Gradient V3 - 37 (2).png",
  "44-white-and-black-mesh.jpg",
  "46-starry-night-soft-gradient.jpg",
  "47-fractal-phantom-gradient-stripes.jpg",
  "pexels-cottonbro-6153354.jpg",
  "pexels-dynamicwang-7582107.jpg",
  "pexels-freestockpro-12969104.jpg",
  "pexels-tara-winstead-8386437.jpg",
  "ClKbRDm3ujAvpZPtQWXZCRq9VA8.jpg",
  "QmPyQ3Z5kk4E7SmevHDizsDnmD7mGru8CKziqxx4zX5tDT.jpeg",
  "ROY4McUzYVb8w2yc2jmXTdpsk.jpg",
  "UUNN0jFl7HUAwPbyAe9N95YSNw.jpg",
  "mCABrawGi4dlnQ2dMY36DkOc5Y.jpg",
  "uIw0MkHLNr2bqX6RYgV4a8Af9XI.jpg",
  "w0JZvRn32BEeLRO2ojBKAkLI.png",
  "609552652_17989190147916784_7348923964946019199_n.jpg",
  "610735727_17989190111916784_629438965937342843_n.jpg",
  "610839926_17989190120916784_3109229899096387059_n.jpg"
]);

const imageTypes = {
  jpeg: 'image/jpeg',
  jpg: 'image/jpeg',
  png: 'image/png',
} as const;

export function getPublicMedia(parts: readonly string[]) {
  if (parts.length !== 3 || parts[0] !== 'portfolio' || parts[1] !== 'web-bg') return null;
  let filename = parts[2];
  if (!publicImages.has(filename)) {
    try {
      filename = decodeURIComponent(filename);
    } catch {
      return null;
    }
  }
  if (!publicImages.has(filename)) return null;
  const extension = filename.split('.').at(-1)?.toLowerCase() as keyof typeof imageTypes | undefined;
  if (!extension || !(extension in imageTypes)) return null;
  return { filename, contentType: imageTypes[extension] };
}

export type ByteRange = { start: number | null; end: number | null };

export function parseMediaRange(value: string): ByteRange | null {
  const match = /^bytes=(\d{0,15})-(\d{0,15})$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : null;
  const end = match[2] ? Number(match[2]) : null;
  if (start === null && end === 0) return null;
  if (start !== null && end !== null && end < start) return null;
  return { start, end };
}

export function resolveMediaRange(range: ByteRange, size: number) {
  if (!size || (range.start !== null && range.start >= size)) return null;
  const start = range.start ?? Math.max(0, size - (range.end ?? 0));
  const end = range.start === null ? size - 1 : Math.min(range.end ?? size - 1, size - 1);
  return { start, end };
}
