import { generateMetadata } from '@/utils/generateMetaData';
import Link from 'next/link';

export const metadata = generateMetadata(
  'Our Team | Arlo Technologies',
  'Meet the team behind Arlo’s AI workflows, software products, and engineering work.',
  '/team',
);

export default function TeamPage() {
  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <section className="main-container pt-32 pb-20 md:pt-44" aria-labelledby="studio-title">
        <div className="max-w-3xl space-y-5">
          <span className="badge badge-green">The studio</span>
          <h1 id="studio-title">Design and engineering at Arlo Technologies</h1>
          <p className="text-lg">We’re the team behind Arlo’s products and engineering work. Our focus is building AI workflows that are useful in ordinary workdays and clear about when a person needs to step in.</p>
          <section className="space-y-2" aria-labelledby="studio-collaboration">
            <h2 id="studio-collaboration" className="text-heading-5">What to bring to a first conversation</h2>
            <p>An existing link, screenshot, or rough description is enough. Tell us who uses it, what slows them down, and any deadline or tool we need to work around. We can then discuss what a first release should include.</p>
          </section>
          <div className="flex flex-wrap gap-3">
            <Link href="/case-study" className="btn btn-primary btn-md">See selected work</Link>
            <Link href="/contact-us" className="btn btn-md btn-white dark:btn-transparent">Contact Arlo</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
