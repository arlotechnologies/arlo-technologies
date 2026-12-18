import { productOverviews } from '@/data/productOverviews';
import ArloAuthLanding from '@/components/products/ArloAuthLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Arlo Auth | Arlo Technologies',
  description: productOverviews['arlo-auth'].summary,
  alternates: {
    canonical: 'https://arlotechnologies.in/products/arlo-auth',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Arlo Auth | Arlo Technologies',
    description: productOverviews['arlo-auth'].summary,
    url: 'https://arlotechnologies.in/products/arlo-auth',
  },
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Arlo Auth',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  url: 'https://arlotechnologies.in/products/arlo-auth',
  description: productOverviews['arlo-auth'].summary,
  publisher: {
    '@type': 'Organization',
    name: 'Arlo Technologies',
    url: 'https://arlotechnologies.in',
  },
};

export default function ArloAuthPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <ArloAuthLanding />
    </main>
  );
}
