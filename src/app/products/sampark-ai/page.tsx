import SamparkLanding from '@/components/products/SamparkLanding';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Sampark AI – Conversations That Drive Business | Arlo Technologies',
  description:
    'Sampark AI is an AI-powered WhatsApp business automation platform developed by Arlo Technologies to streamline customer communication and workflows.',
  alternates: {
    canonical: 'https://arlotechnologies.in/products/sampark-ai',
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: 'Sampark AI | Arlo Technologies',
    description:
      'Your intelligent WhatsApp business assistant—automate conversations, support sales workflows, and simplify operations.',
    url: 'https://arlotechnologies.in/products/sampark-ai',
  },
};

export default function SamparkAiPage() {
  return (
    <main className="min-h-screen">
      <SamparkLanding />
    </main>
  );
}
