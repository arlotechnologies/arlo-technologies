import { productOverviews } from '@/data/productOverviews';
import SanrakshaLanding from '@/components/sanraksha/SanrakshaLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Sanraksha Vault | Arlo Technologies',
  description: productOverviews['sanraksha'].summary,
  alternates: {
    canonical: 'https://arlotechnologies.in/sanraksha',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Sanraksha Vault | Arlo Technologies',
    description: productOverviews['sanraksha'].summary,
    url: 'https://arlotechnologies.in/sanraksha',
  },
};

export default function SanrakshaPage() {
  return (
    <main className="min-h-screen">
      <SanrakshaLanding />
    </main>
  );
}
