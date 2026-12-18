import Features from '@/components/services/Features';
import Services from '@/components/services/Services';
import Solutions from '@/components/services/Solutions';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Software Engineering & AI Services | Arlo Technologies',
  'Explore Arlo Technologies services for custom web and mobile development, product design, automation, and cloud integration.',
  '/services',
);

export default function ServicesPage() {
  return (
    <main className="bg-background-1 dark:bg-background-6">
      <Services />
      <Features />
      <Solutions />
    </main>
  );
}
