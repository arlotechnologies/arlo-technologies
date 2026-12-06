import SamvadLanding from '@/components/products/SamvadLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Samvad Messenger – Bringing People Closer Through Technology | Arlo Technologies',
  description:
    'Samvad Messenger is an India-built messaging platform developed by Arlo Technologies for personal, seamless, and privacy-conscious digital communication.',
  alternates: {
    canonical: 'https://arlotechnologies.in/products/samvad-messenger',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Samvad Messenger | Arlo Technologies',
    description:
      'An India-built messaging platform designed to make digital communication more personal, seamless and accessible.',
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
