import { productOverviews } from '@/data/productOverviews';
import SamrakshaLanding from '@/components/products/SamrakshaLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Samraksha – Your Documents. Your Privacy. Your Control. | Arlo Technologies',
  description: productOverviews['samraksha'].summary,
  alternates: {
    canonical: 'https://arlotechnologies.in/products/samraksha',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Samraksha | Arlo Technologies',
    description: productOverviews['samraksha'].summary,
    url: 'https://arlotechnologies.in/products/samraksha',
  },
};

export default function SamrakshaPage() {
  return (
    <main className="min-h-screen">
      <SamrakshaLanding />
    </main>
  );
}
