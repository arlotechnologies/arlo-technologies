import ArloAuthLanding from '@/components/products/ArloAuthLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Arlo Auth – Authentication Simplified. Security Amplified. | Arlo Technologies',
  description:
    "Arlo Technologies' authentication and identity project. Contact Arlo for current availability and integration details.",
  alternates: {
    canonical: 'https://arlotechnologies.in/products/arlo-auth',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Arlo Auth | Arlo Technologies',
    description: 'Contact Arlo for information about current authentication and identity integration options.',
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
  description:
    'Customer authentication and identity management SaaS platform developed by Arlo Technologies.',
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
