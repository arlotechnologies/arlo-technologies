import Content from '@/components/security-compliance/Content';
import Hero from '@/components/security-compliance/Hero';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Security & Compliance || Arlo Technologies',
  'Discuss AI workflow permissions, action approval, and oversight. Check which security and privacy features apply to a specific product or deployment.',
  '/security',
);

const page = () => {
  return (
    <main className="bg-background-1 dark:bg-background-6">
      <Hero />
      <Content />
    </main>
  );
};

export default page;
