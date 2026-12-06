import ArloAuthLanding from '@/components/products/ArloAuthLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Arlo Auth – Authentication Simplified. Security Amplified. | Arlo Technologies',
  description:
    'Arlo Auth is a customer authentication and identity management SaaS platform developed by Arlo Technologies with email verification, TOTP MFA, Google & GitHub OAuth, and Auth Studio.',
  alternates: {
    canonical: 'https://arlotechnologies.in/products/arlo-auth',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Arlo Auth | Arlo Technologies',
    description: 'Simple, secure and seamless customer authentication for modern applications.',
    url: 'https://arlotechnologies.in/products/arlo-auth',
  },
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Arlo Auth',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  url: 'https://auth.arlotechnologies.in/home',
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
