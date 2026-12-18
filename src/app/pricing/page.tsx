import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  alternates: { canonical: 'https://arlotechnologies.in/pricing' },
  title: 'Pricing and project quotes || Arlo Technologies',
  description: 'Request a quote for website development, custom software, AI automation, or ongoing technical support.',
};

const services = [
  {
    title: 'Websites and online stores',
    text: 'Scope depends on pages or templates, who supplies content, store functions, and whether existing pages or products need to move.',
    input: 'Share the current site, must-have pages, and what visitors need to do first.',
  },
  {
    title: 'Custom apps and AI automation',
    text: 'Scope depends on roles, workflows, integrations, existing data, and how much of the current system can stay in place.',
    input: 'Share one core workflow, the tools it uses, and any actions or data that need review.',
  },
  {
    title: 'Technical care and support',
    text: 'Scope depends on the system, who maintains it now, and whether you need a specific fix, a review, or agreed ongoing help.',
    input: 'Share a link to the system and the problem or maintenance tasks you want covered.',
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
              Request a quote for your website, shop, application, or automation project. We’ll discuss the first release and delivery constraints before pricing the work. If you have a target budget or launch date, include it so we can discuss trade-offs.
            </p>
            <Link href="/contact-us#contact-form" className="btn btn-md btn-primary">Request a quote</Link>
          </div>
          <ul className="mt-12 grid list-none gap-5 md:grid-cols-3">
            {services.map(({ title, text, input }) => (
              <li key={title} className="bg-background-1 dark:bg-background-6 rounded-2xl p-6">
                <h2 className="text-heading-6">{title}</h2>
                <p className="text-tagline-2 mt-3">{text}</p>
                <p className="text-tagline-2 mt-3">{input}</p>
              </li>
            ))}
          </ul>
          <section aria-labelledby="price-scope" className="mx-auto mt-12 max-w-3xl space-y-4">
            <h2 id="price-scope" className="text-heading-5">What to confirm before you approve a quote</h2>
            <ol className="list-decimal space-y-3 pl-5">
              <li>What the first release includes, what it leaves out, and which decisions are still open.</li>
              <li>Who supplies copy, assets, test data, vendor access, and approvals.</li>
              <li>How the work will be reviewed, what will be handed over, and what support is in scope.</li>
              <li>Which third-party fees, such as hosting, subscriptions, or transaction charges, are separate or need confirmation.</li>
            </ol>
          </section>
          <p className="mx-auto mt-10 max-w-[650px] text-center">
            Looking for an Arlo product? <Link href="/products" className="underline underline-offset-4">Browse the product catalog</Link> for
            current access and contact options.
          </p>
        </div>
      </section>
    </main>
  );
}
