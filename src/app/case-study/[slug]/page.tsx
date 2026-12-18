import CaseStudyArticle from '@/components/case-study/CaseStudyArticle';
import { getAllCaseStudies, getCaseStudyBySlug } from '@/data/caseStudies';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudies().map(({ slug }) => ({ slug }));
}

interface CaseStudyDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CaseStudyDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { ...defaultMetadata, title: 'Project Not Found | Arlo Technologies', robots: { index: false, follow: false } };
  }
  const url = `https://arlotechnologies.in/case-study/${study.slug}`;
  return {
    ...defaultMetadata,
    title: study.seoTitle,
    description: study.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: study.seoTitle,
      description: study.metaDescription,
      url,
      type: 'website',
      images: [{ url: study.thumbnail, alt: study.imageAlt }],
    },
  };
}

export default async function CaseStudyDetailsPage({ params }: CaseStudyDetailsPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <CaseStudyArticle study={study} />
    </main>
  );
}
