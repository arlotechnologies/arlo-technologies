import ArloHero from '@/components/home/experience/ArloHero';
import ArloServices from '@/components/home/experience/ArloServices';
import ArloProducts from '@/components/home/experience/ArloProducts';
import { TechnologyMarquee, StatementCTA } from '@/components/home/experience/ArloFinish';
import { InnovationSection, MissionSection, ParallaxSection } from '@/components/home/experience/ArloNarrative';
import { ProcessSection, SelectedWorkSection, TrustSection } from '@/components/home/experience/ArloProof';
import styles from '@/components/home/experience/HomeExperience.module.css';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

const title = 'Arlo Technologies | Software, AI and Digital Product Engineering';
const description = 'Arlo Technologies designs and builds websites, mobile apps, and business software from Hyderabad. Explore our products, engineering services, and selected client work.';

export const metadata: Metadata = {
  ...defaultMetadata,
  title,
  description,
  alternates: { canonical: 'https://arlotechnologies.in' },
  openGraph: { ...defaultMetadata.openGraph, title, description, url: 'https://arlotechnologies.in' },
};

export default function HomePage() {
  return (
    <main id="home-content" data-arlo-home className={styles.page}>
      <ArloHero />
      <TechnologyMarquee />
      <MissionSection />
      <ArloServices />
      <ArloProducts />
      <ParallaxSection />
      <InnovationSection />
      <SelectedWorkSection />
      <ProcessSection />
      <TrustSection />
      <StatementCTA />
    </main>
  );
}
