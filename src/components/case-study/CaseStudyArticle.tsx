import type { PublishedCaseStudy } from '@/data/caseStudies';
import Image from 'next/image';
import Link from 'next/link';

interface CaseStudyArticleProps {
  study: PublishedCaseStudy;
}

export default function CaseStudyArticle({ study }: CaseStudyArticleProps) {
  return (
    <article className="main-container pt-32 pb-20 md:pt-44 md:pb-28">
      <header className="max-w-3xl space-y-4">
        <nav aria-label="Breadcrumb" className="text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/case-study" className="hover:underline">Client projects</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{study.title}</span>
        </nav>
        <span className="badge badge-green !normal-case">{study.categoryLabel}</span>
        <h1>{study.title}</h1>
        <p className="text-lg">{study.metaDescription}</p>
      </header>
      <figure className="mt-10 overflow-hidden rounded-3xl border border-stroke-3 bg-white dark:border-stroke-7 dark:bg-background-6">
        <div className="relative aspect-[2/1]">
          <Image src={study.thumbnail} alt={study.imageAlt} fill unoptimized className="object-contain" />
        </div>
        <figcaption className="px-5 py-3 text-sm">Screenshot of the project website.</figcaption>
      </figure>
      <div className="mt-8 flex flex-wrap gap-3">
        {study.liveUrl && (
          <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-md">
            Visit project website
          </a>
        )}
        <Link href="/contact-us" className="btn btn-md btn-white dark:btn-transparent">Discuss your project</Link>
      </div>
    </article>
  );
}
