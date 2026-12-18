import { isSupabaseAdminConfigured } from '@/lib/supabase/env';
import EditorialArtwork from '@/components/shared/EditorialArtwork';
import ContactInfo from '@/components/contact-page/ContactInfo';
import ContactMap from '@/components/contact-page/ContactMap';
import CTA from '@/components/shared/cta/CTA';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/contact-us' },
  ...defaultMetadata,
  title: 'Contact Us || Arlo Technologies',
  description:
    'Discuss a website, application, or automation project with Arlo Technologies. Share your goals, timeline, and current setup.',
};

const ContactUs = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <ContactInfo formsAvailable={isSupabaseAdminConfigured() && Boolean(process.env.RATE_LIMIT_SALT?.trim())} />
      <EditorialArtwork kind="section" slug="contact-us" />
      <ContactMap />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-green"
        badgeText="Product Support"
        ctaBtnText="Visit Support"
        href="/support"
        ctaHeading="Need help with something you already use?"
        description="For account access, technical issues, or product questions, use Support so you can share the details needed to reproduce the issue."
      />
    </main>
  );
};

export default ContactUs;
