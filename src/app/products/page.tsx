import ProductsCatalog from '@/components/products/ProductsCatalog';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Products | Arlo Technologies',
  description:
    'Explore software products engineered by Arlo Technologies, including Samvad Messenger and Sanraksha Vault.',
  alternates: {
    canonical: 'https://arlotechnologies.in/products',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Products | Arlo Technologies',
    description:
      'Explore software products engineered by Arlo Technologies, including Samvad Messenger and Sanraksha Vault.',
    url: 'https://arlotechnologies.in/products',
  },
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <ProductsCatalog />
    </main>
  );
}
