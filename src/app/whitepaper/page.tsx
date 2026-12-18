import FeaturedResearch from '@/components/white-paper/FeaturedResearch';
import Hero from '@/components/white-paper/Hero';
import Research from '@/components/white-paper/Researchs';
import WhitepaperAudienceAndApproach from '@/components/white-paper/WhitepaperAudienceAndApproach';
import WhitepaperCategories from '@/components/white-paper/WhitepaperCategories';
import WhitepaperCTA from '@/components/white-paper/WhitepaperCTA';
import WhitepaperFaq from '@/components/white-paper/WhitepaperFaq';
import WhitepaperKnowledge from '@/components/white-paper/WhitepaperKnowledge';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Technical Guides & Whitepapers | Arlo Technologies',
  'Read practical browser-based guides on software architecture, workflow automation, product design, security, and operating AI systems.',
  '/whitepaper',
);

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-5">
      <Hero />
      <WhitepaperKnowledge />
      <WhitepaperCategories />
      <FeaturedResearch />
      <Research />
      <WhitepaperAudienceAndApproach />
      <WhitepaperFaq />
      <WhitepaperCTA />
    </main>
  );
};

export default page;
