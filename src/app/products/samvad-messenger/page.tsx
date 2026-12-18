import { productOverviews } from '@/data/productOverviews';
import SamvadLanding from '@/components/products/SamvadLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Samvad Messenger – Bringing People Closer Through Technology | Arlo Technologies',
  description: productOverviews['samvad-messenger'].summary,
  alternates: {
    canonical: 'https://arlotechnologies.in/products/samvad-messenger',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Samvad Messenger | Arlo Technologies',
    description: productOverviews['samvad-messenger'].summary,
    url: 'https://arlotechnologies.in/products/samvad-messenger',
  },
};

export default function SamvadMessengerPage() {
  return (
    <main className="min-h-screen">
      <SamvadLanding />
    </main>
  );
}
