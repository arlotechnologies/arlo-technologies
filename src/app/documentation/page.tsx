import DocsContent from '@/components/documentation/DocsContent';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  alternates: { canonical: '/documentation' },
  title: 'Product Help & Documentation | Arlo Technologies',
  description: 'Find the right Arlo product, get help signing in, and learn what to include when reporting a problem.',
};

export default function DocumentationPage() {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <DocsContent />
    </main>
  );
}
