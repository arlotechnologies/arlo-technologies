import ProductLegalView from '@/components/products/ProductLegalView';
import { PRODUCT_SLUGS, productLegalData, type ProductSlug } from '@/data/productLegalData';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = productLegalData[slug as ProductSlug];
  if (!product) {
    return defaultMetadata;
  }
  const url = `https://arlotechnologies.in/products/${product.slug}/privacy-policy`;
  const description = `Privacy Policy for ${product.name} by Arlo Technologies.`;
  return {
    ...defaultMetadata,
    title: `${product.name} Privacy Policy | Arlo Technologies`,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...defaultMetadata.openGraph,
      title: `${product.name} Privacy Policy | Arlo Technologies`,
      description,
      url,
    },
  };
}

export default async function ProductPrivacyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productLegalData[slug as ProductSlug];
  if (!product) {
    notFound();
  }

  return (
    <main className="bg-background-3 dark:bg-background-7 min-h-screen">
      <ProductLegalView product={product} kind="privacy-policy" />
    </main>
  );
}
