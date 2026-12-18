import Content from '@/components/our-manifesto/Content';
import Hero from '@/components/our-manifesto/Hero';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Our Manifesto || Arlo Technologies',
  'Define the job, limit what an AI agent can do, test failures, and give people a way to take over.',
  '/our-manifesto',
);

const page = () => {
  return (
    <main className="bg-background-1 dark:bg-background-5">
      <Hero />
      <Content />
    </main>
  );
};

export default page;
