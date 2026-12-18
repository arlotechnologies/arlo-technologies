import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Press & Media | Arlo Technologies',
  description: 'Find company background, selected work, and a contact point for media inquiries.',
  alternates: { canonical: 'https://arlotechnologies.in/press' },
};

export default function PressPage() {
  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <section className="main-container pt-32 pb-20 md:pt-44" aria-labelledby="press-title">
        <div className="max-w-3xl space-y-5">
          <span className="badge badge-green">Company</span>
          <h1 id="press-title">Press and media inquiries</h1>
          <p className="text-lg">
            Arlo Technologies is a software studio working on websites, digital products, and automation.
            For interviews, company information, or permission to use brand assets, contact Arlo directly. Include your publication or organisation, the topic, what you need, and your deadline.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact-us" className="btn btn-primary btn-md">Send a media inquiry</Link>
            <Link href="/about" className="btn btn-md btn-white dark:btn-transparent">About the company</Link>
            <Link href="/case-study" className="btn btn-md btn-white dark:btn-transparent">Selected work</Link>
            <Link href="/brandkit" className="btn btn-md btn-white dark:btn-transparent">Open the brand kit</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
