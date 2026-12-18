import { productOverviews } from '@/data/productOverviews';
import SamparkLanding from '@/components/products/SamparkLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Sampark AI – Conversations That Drive Business | Arlo Technologies',
  description: productOverviews['sampark-ai'].summary,
  alternates: {
    canonical: 'https://arlotechnologies.in/products/sampark-ai',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Sampark AI | Arlo Technologies',
    description: productOverviews['sampark-ai'].summary,
    url: 'https://arlotechnologies.in/products/sampark-ai',
  },
};

export default function SamparkAiPage() {
  return (
    <main className="min-h-screen">
      <SamparkLanding />
    </main>
  );
}
