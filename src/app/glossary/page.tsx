import GlossaryCTA from '@/components/glossary/GlossaryCTA';
import Heading from '@/components/glossary/Heading';
import ShowGlossary from '@/components/glossary/ShowGlossary';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  alternates: { canonical: '/glossary' },
  title: 'Software, AI & Product Glossary | Arlo Technologies',
  description:
    'Plain-language definitions and examples for software, AI, automation, and product design. Browse technical terms from API to zero trust.',
};

const page = () => {
  return (
    <main className="bg-background-2 dark:bg-background-7">
      <Heading />
      <ShowGlossary />
      <GlossaryCTA />
    </main>
  );
};

export default page;
