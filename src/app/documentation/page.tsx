import DocsContent from '@/components/documentation/DocsContent';
import CTA from '@/components/shared/cta/CTA';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/documentation' },
  ...defaultMetadata,
  title: 'Documentation - Creative Portfolio || Arlo Technologies',
};

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <DocsContent />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-yellow-v2"
        badgeText="Get Started"
        ctaHeading="Need help with a product?"
        description="If you have any questions, feel free to reach out to our team."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Get started"
      />
    </main>
  );
};

export default page;
