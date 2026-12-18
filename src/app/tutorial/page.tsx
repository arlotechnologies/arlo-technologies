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

const exercises = [
  {
    title: 'Test one journey on your website',
    reference: 'building-a-website-that-does-more-than-look-good',
    steps: [
      'Pick a task such as sending an enquiry and start from the page a visitor actually lands on.',
      'Try the task on a narrow screen and using only the keyboard. Check that fields and errors are understandable.',
      'Confirm the enquiry arrived at its intended destination. Record the first point where a visitor could get stuck.',
    ],
  },
  {
    title: 'Map a workflow before automating it',
    reference: 'from-repetitive-tasks-to-intelligent-automation',
    steps: [
      'Write down what triggers the workflow, what information comes in, and how you know the job is finished.',
      'Mark decisions as either a fixed rule or a judgement call. Decide who handles the exceptions.',
      'Test one low-risk example and one failed input before connecting live data or approving writes.',
    ],
  },
  {
    title: 'Define a metric a team can act on',
    reference: 'turning-business-data-into-better-decisions',
    steps: [
      'Choose a decision first, such as whether to shorten an enquiry form.',
      'Define the event, the group of visitors, and the time window. Document what counts as a successful submission.',
      'Record a baseline and change one thing. Review the result alongside actual enquiry quality.',
    ],
  },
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
        <section className="mt-10 space-y-5" aria-labelledby="guide-exercises-title">
          <h2 id="guide-exercises-title" className="text-heading-4">Three exercises to try on your own project</h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {exercises.map((exercise) => (
              <article key={exercise.reference} className="space-y-4 rounded-2xl border border-stroke-1 p-6 dark:border-stroke-7">
                <h3 className="text-heading-6">{exercise.title}</h3>
                <ol className="list-decimal space-y-2 pl-5">
                  {exercise.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <Link className="inline-block underline underline-offset-4" href={`/blog/${exercise.reference}`}>Read the guide: {exercise.title.toLowerCase()}</Link>
              </article>
            ))}
          </div>
        </section>
        <h2 className="mt-14 text-heading-4">Read a full guide</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((article) => <BlogCard key={article.id} article={article} />)}
        </div>
        <Link href="/blog" className="btn btn-primary btn-md mt-10">Browse all articles</Link>
      </section>
    </main>
  );
}
