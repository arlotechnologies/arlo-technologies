import SamrakshaLanding from '@/components/products/SamrakshaLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Samraksha – Your Documents. Your Privacy. Your Control. | Arlo Technologies',
  description:
    'Samraksha is a secure digital vault web application developed by Arlo Technologies to store, organize, and manage important documents in one centralized space.',
  alternates: {
    canonical: 'https://arlotechnologies.in/products/samraksha',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Samraksha | Arlo Technologies',
    description:
      'A smarter way to secure what matters. Store, organize, and manage essential personal and professional documents in one centralized digital vault.',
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
