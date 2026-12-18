import CTA from '@/components/about/CTA';
import OurMission from '@/components/about/OurMission';
import VisionStatement from '@/components/about/VisionStatement';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  ...defaultMetadata,
  title: 'About us - Creative Portfolio || Arlo Technologies',
};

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
