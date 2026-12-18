import images from './editorialArtworkManifest.json';

export type EditorialKind = 'blog' | 'case' | 'product' | 'section';
export type EditorialAsset = { src: string; alt: string; width: number; height: number };

const manifest: Record<EditorialKind, Readonly<Record<string, EditorialAsset>>> = images;

export function editorialArtwork(kind: EditorialKind, exactSlug: string): EditorialAsset | undefined {
  const group = manifest[kind];
  return Object.prototype.hasOwnProperty.call(group, exactSlug) ? group[exactSlug] : undefined;
}

export function isLegacyBlogDirectory(folder: string): boolean {
  return folder.replace(/\\/g, '/').replace(/\/+$/, '') === 'src/data/blogs';
}
