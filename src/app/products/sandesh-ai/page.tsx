import SandeshLanding from '@/components/products/SandeshLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Sandesh AI – Intelligent Communication. Smarter Business Growth. | Arlo Technologies',
  description:
    'Sandesh AI is an AI-powered business communication and marketing automation SaaS platform developed by Arlo Technologies.',
  alternates: {
    canonical: 'https://arlotechnologies.in/products/sandesh-ai',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Sandesh AI | Arlo Technologies',
    description:
      'Transform conversations into opportunities with AI-powered replies, lead intelligence, and automated follow-ups.',
    url: 'https://arlotechnologies.in/products/sandesh-ai',
  },
};

export default function SandeshAiPage() {
  return (
    <main className="min-h-screen">
      <SandeshLanding />
    </main>
  );
}
