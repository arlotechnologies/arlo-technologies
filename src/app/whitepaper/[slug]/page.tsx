import Content from '@/components/whitepaper-details/Content';
import { generateMetadata as makeMetadata } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';

export const dynamicParams = false;

export function generateStaticParams() {
  return getMarkDownData('src/data/whitepaper').map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { data } = getMarkDownContent('src/data/whitepaper/', slug);
  return makeMetadata(`${data.title} | Arlo Technologies`, data.description, `/whitepaper/${encodeURIComponent(slug)}`);
}

export default async function WhitepaperPage({ params }: Props) {
  const { slug } = await params;
  return (
    <main className="dark:bg-background-5 bg-white">
      <Content slug={slug} />
    </main>
  );
}
