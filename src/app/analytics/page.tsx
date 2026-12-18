import BlogCard from '@/features/blog/components/BlogCard';
import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Analytics & Reporting Design | Arlo Technologies',
  description: 'Discuss an analytics project: data sources, reporting workflows, and clear software dashboards.',
  alternates: { canonical: 'https://arlotechnologies.in/analytics' },
};

export default function AnalyticsPage() {
  const guide = blogContentProvider.getArticleBySlug('turning-business-data-into-better-decisions');
  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <section className="main-container grid gap-10 pt-32 pb-20 md:grid-cols-[1.45fr_1fr] md:pt-44" aria-labelledby="analytics-title">
        <div className="max-w-3xl space-y-5">
          <span className="badge badge-green">Services</span>
          <h1 id="analytics-title">Analytics and reporting design</h1>
          <p className="text-lg">
            Start with the decisions your team needs to make. We can help define useful measures,
            connect the right data sources, and design reports that show what changed and where to look next.
          </p>
          <ul className="list-inside list-disc space-y-2">
            <li>Identify the data you have and where it comes from.</li>
            <li>Define measures and agree who should see them.</li>
            <li>Design reporting and dashboards around the work people do.</li>
          </ul>
          <Link href="/contact-us" className="btn btn-primary btn-md">Discuss an analytics project</Link>
        </div>
        {guide && <BlogCard article={guide} />}
      </section>
    </main>
  );
}
