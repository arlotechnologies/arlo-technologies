import Content from '@/components/brand-kit/Content';
import Hero from '@/components/brand-kit/Hero';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Arlo Technologies Brand Kit | Official Logos and Colours',
  'Download approved Arlo logo formats and find colour, placement, and press contact guidance.',
  '/brandkit',
);

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <Hero />
      <Content />
    </main>
  );
};

export default page;
