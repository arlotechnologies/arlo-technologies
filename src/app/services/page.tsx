import Features from '@/components/services/Features';
import Services from '@/components/services/Services';
import Solutions from '@/components/services/Solutions';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Agentic AI & Technology Services | Arlo Technologies',
  'Design AI workflows, connect business systems, and build web or mobile applications around a clear outcome and review process.',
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
