import type { PublishedCaseStudy } from '@/data/caseStudies';
import Image from 'next/image';
import Link from 'next/link';

interface CaseStudyArticleProps {
  study: PublishedCaseStudy;
}

export default function CaseStudyArticle({ study }: CaseStudyArticleProps) {
  const { narrative } = study;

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
        <p className="text-heading-5">{narrative.focus}</p>
        <p><strong>Who it is for:</strong> {narrative.audience}</p>
      </header>
      <figure className="mt-10 overflow-hidden rounded-3xl border border-stroke-3 bg-white dark:border-stroke-7 dark:bg-background-6">
        <div className="relative aspect-[2/1]">
          <Image src={study.thumbnail} alt={study.imageAlt} fill unoptimized className="object-contain" />
        </div>
        <figcaption className="px-5 py-3 text-sm">{study.slug === 'aeli-adops'
          ? 'Portfolio artwork. The dashboard and figures are illustrative, not reported results.'
          : 'Project portfolio artwork.'}</figcaption>
      </figure>
      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-8">
          <section aria-labelledby="project-challenge" className="space-y-3">
            <h2 id="project-challenge" className="text-heading-5">The challenge</h2>
            <p>{narrative.challenge}</p>
          </section>
          <section aria-labelledby="visible-work" className="space-y-3">
            <h2 id="visible-work" className="text-heading-5">What the project shows</h2>
            <p>{narrative.visibleWork}</p>
          </section>
          <section aria-labelledby="project-takeaway" className="space-y-3">
            <h2 id="project-takeaway" className="text-heading-5">Design takeaway</h2>
            <p>{narrative.takeaway}</p>
          </section>
        </div>
        <aside aria-labelledby="project-evidence" className="self-start space-y-3 rounded-2xl border border-stroke-3 bg-white p-6 dark:border-stroke-7 dark:bg-background-6">
          <h2 id="project-evidence" className="text-heading-6">What we verified</h2>
          <p className="text-sm">{narrative.evidence}</p>
        </aside>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        {study.liveUrl && (
          <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-md">
            Open project website
          </a>
        )}
        <Link href="/contact-us" className="btn btn-md btn-white dark:btn-transparent">Discuss your project</Link>
      </div>
    </article>
  );
}
