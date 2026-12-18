import FaqTab from '@/components/faq/FaqTab';
import CTA from '@/components/shared/cta/CTA';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/faq' },
  ...defaultMetadata,
  title: 'Frequently Asked Questions | Arlo Technologies',
  description: 'Answers about project inquiries, product support, release notes, and Arlo policies.',
};

const FAQ = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <FaqTab />
      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="!badge-cyan"
        badgeText="Get Started"
        ctaHeading="Still have a question?"
        description="For an existing product or project issue, start with Support. For a new project, use the contact page."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Visit Support"
        href="/support"
      />
    </main>
  );
};

export default FAQ;
