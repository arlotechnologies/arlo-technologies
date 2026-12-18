import CTA from '@/components/about/CTA';
import OurMission from '@/components/about/OurMission';
import VisionStatement from '@/components/about/VisionStatement';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'About Arlo Technologies | Agentic AI & Software Engineering',
  'Arlo Technologies is building agentic AI products around customer conversations and provides software engineering and integration services.',
  '/about',
);

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <VisionStatement />
      <OurMission />
      <WhyChooseUs />
      <CTA />
    </main>
  );
};

export default page;
