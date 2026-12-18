import GdprContent from '@/components/gdpr/GdprContent';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'GDPR | Arlo Technologies',
  'Read information about GDPR and privacy rights at Arlo Technologies.',
  '/gdpr',
);

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-6">
      <GdprContent />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-yellow-v2"
        badgeText="Get Started"
        ctaHeading="Questions about your privacy rights?"
        description="If you have any questions, feel free to reach out to our team."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Get started"
      />
    </main>
  );
};

export default page;
