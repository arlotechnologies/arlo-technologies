import BlogCard from '@/features/blog/components/BlogCard';
import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Analytics & Reporting Design | Arlo Technologies',
  description: 'Plan an analytics or reporting project: define measures, trace data to its source, and validate a dashboard against real decisions.',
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
            Start with a decision: what needs attention and who can act on it? We can scope the measures, data sources, and reporting workflow around that question before building a dashboard.
          </p>
          <ul className="list-inside list-disc space-y-2">
            <li>Bring a sample report, note where each figure comes from, and omit any sensitive records.</li>
            <li>Agree how to count and filter each measure and who can see it.</li>
            <li>Choose how often to refresh the figures and how to show incomplete data.</li>
          </ul>
          <Link href="/contact-us#contact-form" className="btn btn-primary btn-md">Discuss an analytics project</Link>
        </div>
        {guide && <BlogCard article={guide} />}
      </section>
      <section className="main-container pb-20 lg:pb-28" aria-labelledby="analytics-workflow">
        <h2 id="analytics-workflow">How a reporting project takes shape</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {[
            { title: 'Define the question', text: 'Choose the decision the report needs to support. Record the formula, time window, owner, and audience for each measure.' },
            { title: 'Trace and validate the data', text: 'Map fields to their systems of record. Compare a few known records against the source and check edge cases, such as refunds, duplicates, and late entries.' },
            { title: 'Design for the next action', text: 'Show what changed, when the data refreshed, and where the user can review the underlying records. Agree who will maintain measures and investigate data gaps.' },
          ].map(({title, text}) => (
            <article key={title} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3">{text}</p>
            </article>
          ))}
        </div>
        <aside className="mt-8 max-w-3xl rounded-2xl bg-background-3 p-6 dark:bg-background-6">
          <h3 className="text-xl font-semibold">Illustrative example: weekly order reporting</h3>
          <p className="mt-3">A team wants to see paid orders and refunds separately. Define the reporting cut-off and the source for each status, then compare the totals with sample order and refund records before relying on the report.</p>
        </aside>
      </section>
    </main>
  );
}
