import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'The Studio | Arlo Technologies',
  description: 'Learn how Arlo Technologies approaches software design, web engineering, and automation.',
  alternates: { canonical: 'https://arlotechnologies.in/team' },
};

export default function TeamPage() {
  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <section className="main-container pt-32 pb-20 md:pt-44" aria-labelledby="studio-title">
        <div className="max-w-3xl space-y-5">
          <span className="badge badge-green">The studio</span>
          <h1 id="studio-title">Design and engineering at Arlo Technologies</h1>
          <p className="text-lg">We work on websites, software products, and automation. Start by telling us what you want to build or improve.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/case-study" className="btn btn-primary btn-md">See selected work</Link>
            <Link href="/contact-us" className="btn btn-md btn-white dark:btn-transparent">Contact Arlo</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
