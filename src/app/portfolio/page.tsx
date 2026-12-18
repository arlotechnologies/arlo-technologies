import About from '@/components/portfolio/About';
import Blog from '@/components/portfolio/Blog';
import CTA from '@/components/shared/cta/CTA';
import Hero from '@/components/portfolio/Hero';
import Process from '@/components/portfolio/Process';
import Projects from '@/components/portfolio/Projects';
import Services from '@/components/portfolio/Services';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Engineering Portfolio | Arlo Technologies',
  'Explore Arlo Technologies engineering work in ecommerce, logistics, education, publishing, and scientific supply.',
  '/portfolio',
);

const PortfolioPage = () => {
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

PortfolioPage.displayName = 'PortfolioPage';
export default PortfolioPage;
