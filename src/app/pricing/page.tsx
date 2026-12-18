import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: { canonical: '/pricing' },
  ...defaultMetadata,
  title: 'Pricing and project quotes || Arlo Technologies',
  description: 'Request a quote for website development, custom software, AI automation, or ongoing technical support.',
};

const services = [
  {
    title: 'Websites and online stores',
    text: 'Tell us about your pages, content, integrations, and any existing site you want to improve.',
  },
  {
    title: 'Custom apps and AI automation',
    text: 'Describe what the software should do, who will use it, and which tools or data it needs to connect to.',
  },
  {
    title: 'Technical care and support',
    text: 'Share the site or application you need support for and the kind of ongoing help you are looking for.',
  },
];

export default function PricingPage() {
  return (
    <main className="bg-background-3 dark:bg-background-7 min-h-screen">
      <section className="pt-[140px] pb-16 lg:pt-[180px] lg:pb-24" aria-labelledby="pricing-heading">
        <div className="main-container">
          <div className="mx-auto max-w-[760px] space-y-5 text-center">
            <h1 id="pricing-heading" className="text-heading-2">Pricing and project quotes</h1>
            <p className="text-tagline-1">
              We quote based on the work your project needs. Share your goals, timeline, and any integrations so we can
              discuss scope and pricing with you.
            </p>
            <Link href="/contact-us#contact-form" className="btn btn-md btn-primary">Request a quote</Link>
          </div>
          <ul className="mt-12 grid list-none gap-5 md:grid-cols-3">
            {services.map(({ title, text }) => (
              <li key={title} className="bg-background-1 dark:bg-background-6 rounded-2xl p-6">
                <h2 className="text-heading-6">{title}</h2>
                <p className="text-tagline-2 mt-3">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-[650px] text-center">
            Looking for an Arlo product? <Link href="/products" className="underline underline-offset-4">Browse the product catalog</Link> for
            current access and contact options.
          </p>
        </div>
      </section>
    </main>
  );
}
