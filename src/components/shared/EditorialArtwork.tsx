import Image from 'next/image';
import { editorialArtwork, type EditorialKind } from '@/data/editorialArtwork';

type EditorialArtworkProps = {
  kind: EditorialKind;
  slug: string;
  layout?: 'card' | 'inline' | 'standalone';
};

export default function EditorialArtwork({ kind, slug, layout = 'standalone' }: EditorialArtworkProps) {
  const art = editorialArtwork(kind, slug);
  if (!art) return null;

  const compact = layout === 'card';

  return (
    <figure
      className={
        layout === 'standalone'
          ? 'main-container my-10 overflow-hidden sm:my-14 lg:my-20'
          : compact
            ? 'mt-6'
            : 'w-full'
      }>
      <div
        className={
          compact
            ? 'aspect-[3/2] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800'
            : 'mx-auto max-w-[1120px] overflow-hidden rounded-[24px] border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800'
        }>
        <Image
          src={art.src}
          alt={compact ? '' : art.alt}
          width={art.width}
          height={art.height}
          unoptimized
          className={compact ? 'h-full w-full object-cover' : 'h-auto w-full object-contain'}
        />
      </div>
    </figure>
  );
}
