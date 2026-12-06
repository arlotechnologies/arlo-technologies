import type { ProductSlug } from '@/data/productLegalData';
import Link from 'next/link';

export const ProductLegalBar = ({ slug, name }: { slug: ProductSlug; name: string }) => (
  <section className="pb-14">
    <div className="main-container">
      <div className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-6 py-4">
        <span className="text-tagline-2 text-secondary/70 dark:text-accent/70 font-medium">
          {name} Legal &amp; Compliance
        </span>
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          <Link
            href={`/products/${slug}/legal`}
            className="text-primary-600 dark:text-primary-400 underline-offset-4 hover:underline">
            Legal Hub
          </Link>
          <Link
            href={`/products/${slug}/privacy-policy`}
            className="text-primary-600 dark:text-primary-400 underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          <Link
            href={`/products/${slug}/terms`}
            className="text-primary-600 dark:text-primary-400 underline-offset-4 hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  </section>
);
