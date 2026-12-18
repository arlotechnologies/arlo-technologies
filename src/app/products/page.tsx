import ProductsCatalog from '@/components/products/ProductsCatalog';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Arlo Ecosystem | Sandesh AI, Sampark AI & More',
  'Explore Arlo’s business AI products, including Sandesh AI and Sampark AI, plus projects in identity, messaging, and document organization.',
  '/products',
);

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <ProductsCatalog />
    </main>
  );
}
