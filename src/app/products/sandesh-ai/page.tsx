import { productOverviews } from '@/data/productOverviews';
import SandeshLanding from '@/components/products/SandeshLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Sandesh AI – Intelligent Communication. Smarter Business Growth. | Arlo Technologies',
  description: productOverviews['sandesh-ai'].summary,
  alternates: {
    canonical: 'https://arlotechnologies.in/products/sandesh-ai',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Sandesh AI | Arlo Technologies',
    description: productOverviews['sandesh-ai'].summary,
    url: 'https://arlotechnologies.in/products/sandesh-ai',
  },
};

export default function SandeshAiPage() {
  return (
    <main className="min-h-screen">
      <SandeshLanding />
    </main>
  );
}
