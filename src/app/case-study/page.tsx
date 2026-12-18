import { getAllCaseStudies } from '@/data/caseStudies';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Client Projects | Arlo Technologies',
  description: 'Read five Arlo Technologies case studies on ecommerce, logistics, education, publishing and scientific supply.',
  alternates: { canonical: 'https://arlotechnologies.in/case-study' },
};

export default function CaseStudyPage() {
  const projects = getAllCaseStudies();

  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <section className="main-container pt-32 pb-20 md:pt-44" aria-labelledby="client-projects">
        <div className="space-y-4">
          <span className="badge badge-green">Portfolio</span>
          <h1 id="client-projects">Selected client projects</h1>
          <p>See who each project serves, how it presents its offer, and what other teams can learn from it.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.slug} className="overflow-hidden rounded-2xl border border-stroke-3 bg-white dark:border-stroke-7 dark:bg-background-6">
              <Link href={`/case-study/${project.slug}`} aria-label={`View ${project.title} project`} className="block">
                <div className="relative aspect-[2/1]">
                  <Image src={project.thumbnail} alt={project.imageAlt} fill unoptimized className="object-contain" />
                </div>
              </Link>
              <div className="space-y-2 p-5">
                <p className="text-xs uppercase tracking-wide">{project.categoryLabel}</p>
                <h2 className="text-heading-6"><Link href={`/case-study/${project.slug}`} className="hover:underline">{project.title}</Link></h2>
                <p className="text-sm">{project.narrative.focus}</p>
                <Link href={`/case-study/${project.slug}`} aria-label={`Read the ${project.title} case study`} className="inline-block pt-2 text-sm font-semibold underline underline-offset-4">Read case study</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
