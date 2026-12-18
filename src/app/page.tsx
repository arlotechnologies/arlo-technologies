import ArloHero from '@/components/home/experience/ArloHero';
import ArloServices from '@/components/home/experience/ArloServices';
import ArloProducts from '@/components/home/experience/ArloProducts';
import { TechnologyMarquee, StatementCTA } from '@/components/home/experience/ArloFinish';
import { InnovationSection, MissionSection, ParallaxSection } from '@/components/home/experience/ArloNarrative';
import { ProcessSection, TrustSection } from '@/components/home/experience/ArloProof';
import styles from '@/components/home/experience/HomeExperience.module.css';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

const title = 'Arlo Technologies | Agentic AI Products & Technology Services';
const description = 'Arlo Technologies is building an agentic AI ecosystem for customer communication and business workflows, supported by software engineering and integration services.';

export const metadata: Metadata = {
  ...defaultMetadata,
  title,
  description,
  alternates: { canonical: 'https://arlotechnologies.in' },
  openGraph: { ...defaultMetadata.openGraph, title, description, url: 'https://arlotechnologies.in' },
  twitter: { ...defaultMetadata.twitter, title, description },
};

export default function HomePage() {
  return (
    <main id="home-content" data-arlo-home className={styles.page}>
      <ArloHero />
      <TechnologyMarquee />
      <MissionSection />
      <ArloProducts />
      <ArloServices />
      <ParallaxSection />
      <InnovationSection />
      <ProcessSection />
      <TrustSection />
      <StatementCTA />
    </main>
  );
}
