import BlogCard from '@/features/blog/components/BlogCard';
import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import { generateMetadata } from '@/utils/generateMetaData';
import Link from 'next/link';

export const metadata = generateMetadata(
  'Analytics & Reporting Design | Arlo Technologies',
  'Choose pilot measures to test whether an AI workflow improves assignment, resolution, escalation quality, and rework.',
  '/analytics',
);

export default function AnalyticsPage() {
  const guide = blogContentProvider.getArticleBySlug('turning-business-data-into-better-decisions');
  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <section className="main-container grid gap-10 pt-32 pb-20 md:grid-cols-[1.45fr_1fr] md:pt-44" aria-labelledby="analytics-title">
        <div className="max-w-3xl space-y-5">
          <span className="badge badge-green">Services</span>
          <h1 id="analytics-title">Measure the work, not just the replies.</h1>
          <p className="text-lg">
            Choose measures that show whether the workflow improved: time to assignment, requests resolved, correct escalations, and actions staff had to undo. These are pilot measures, not published Arlo results.
          </p>
          <ul className="list-inside list-disc space-y-2">
            <li>Bring a redacted example of how the team tracks its work today.</li>
            <li>Agree what counts as a correct escalation or a resolved request before the pilot.</li>
            <li>Compare the pilot with the current process over a comparable period and flag missing data.</li>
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
          <h3 className="text-xl font-semibold">Illustrative example: inquiry triage</h3>
          <p className="mt-3">A team wants inquiries to reach the right person sooner. Track time to assignment and compare a sample of suggested owners with staff decisions. Review incorrect assignments before changing the rollout.</p>
        </aside>
      </section>
    </main>
  );
}
