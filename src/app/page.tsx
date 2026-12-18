import About from '@/components/home/About';
import Blog from '@/components/home/Blog';
import CTA from '@/components/shared/cta/CTA';
import Hero from '@/components/home/Hero';
import Process from '@/components/home/Process';
import Projects from '@/components/home/Projects';
import Services from '@/components/home/Services';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Arlo Technologies | Intelligent Software, Digital Products & Engineering Studio',
  description:
    'Arlo Technologies engineers intelligent software platforms, modern digital products, and high-impact technology solutions for forward-thinking businesses and startups.',
  alternates: {
    canonical: 'https://arlotechnologies.in',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Arlo Technologies | Intelligent Software, Digital Products & Engineering Studio',
    description:
      'Arlo Technologies engineers intelligent software platforms, modern digital products, and high-impact technology solutions for forward-thinking businesses and startups.',
    url: 'https://arlotechnologies.in',
  },
};

const HomePage = () => {
  return (
    <main className="bg-background-2 dark:bg-background-5">
      <Hero />
      <About />
      <Projects />
      <Services />
      <Process />
      <Blog />
      <CTA badgeText="Contact Arlo" ctaHeading="Have a project in mind?" description="Tell us what you want to build and where you need help." ctaBtnText="Discuss a project" />
    </main>
  );
};

HomePage.displayName = 'HomePage';
export default HomePage;
