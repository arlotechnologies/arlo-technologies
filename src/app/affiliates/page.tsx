import AffiliateCTA from '@/components/affiliates/AffiliateCTA';
import AffiliateProcess from '@/components/affiliates/AffiliateProcess';
import AffiliateProgram from '@/components/affiliates/AffiliateProgram';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Affiliate Program | Arlo Technologies',
  description:
    'Learn how to ask about joining Arlo’s affiliate programme, what to include, and where to review the current policy.',
  alternates: {
    canonical: 'https://arlotechnologies.in/affiliates',
  },
};

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <AffiliateProgram />
      <AffiliateProcess />
      <AffiliateCTA />
    </main>
  );
};

export default page;
