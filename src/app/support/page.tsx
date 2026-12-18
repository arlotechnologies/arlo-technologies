import { isSupabaseAdminConfigured } from '@/lib/supabase/env';
import Contact from '@/components/support/Contact';
import NeedHelp from '@/components/support/NeedHelp';
import Services from '@/components/support/Services';
import SupportCTA from '@/components/support/SupportCTA';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/support' },
  ...defaultMetadata,
  title: 'Support & Help Center || Arlo Technologies',
  description:
    'Need help with Arlo Technologies? Connect with our team or explore our support resources.',
};

const Support = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <NeedHelp />
      <Services />
      <Contact formsAvailable={isSupabaseAdminConfigured() && Boolean(process.env.RATE_LIMIT_SALT?.trim())} />
      <SupportCTA />
    </main>
  );
};

export default Support;
