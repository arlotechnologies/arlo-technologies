import CareerCTA from '@/components/career/CareerCTA';
import CareerDetailsBody from '@/components/career/CareerDetailsBody';
import { getOpenCareerPositions } from '@/utils/careerOpenings';
import { generateMetadata as makeMetadata } from '@/utils/generateMetaData';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const position = getOpenCareerPositions().find((item) => item.slug === slug);
  if (!position) notFound();
  return makeMetadata(`${position.title} | Careers at Arlo Technologies`, position.shortDescription, `/career/${slug}`);
}

export default async function CareerDetails({ params }: Props) {
  const { slug } = await params;
  if (!getOpenCareerPositions().some((position) => position.slug === slug)) notFound();

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <CareerDetailsBody slug={slug} />
      <CareerCTA />
    </main>
  );
}
