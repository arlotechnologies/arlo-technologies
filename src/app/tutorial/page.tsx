import BlogCard from '@/features/blog/components/BlogCard';
import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Practical Engineering Guides | Arlo Technologies',
  description: 'Read practical guides on web development, automation, security, and using business data.',
  alternates: { canonical: 'https://arlotechnologies.in/tutorial' },
};

const guideSlugs = [
  'building-a-website-that-does-more-than-look-good',
  'from-repetitive-tasks-to-intelligent-automation',
  'security-by-design-building-trust-into-software-from-day-one',
  'turning-business-data-into-better-decisions',
  'technical-seo-for-modern-websites-a-practical-checklist',
  'ui-vs-ux-why-great-digital-products-need-both',
];

export default function TutorialPage() {
  const guides = guideSlugs
    .map((slug) => blogContentProvider.getArticleBySlug(slug))
    .filter((article) => article !== undefined);

  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <section className="main-container pt-32 pb-20 md:pt-44" aria-labelledby="guides-title">
        <div className="max-w-3xl space-y-5">
          <span className="badge badge-green">Resources</span>
          <h1 id="guides-title">Practical engineering guides</h1>
          <p className="text-lg">Start with written guides from the Arlo Journal. Each one focuses on a decision or task you can apply to a real project.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((article) => <BlogCard key={article.id} article={article} />)}
        </div>
        <Link href="/blog" className="btn btn-primary btn-md mt-10">Browse all articles</Link>
      </section>
    </main>
  );
}
