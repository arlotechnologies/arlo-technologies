import { agencyServices, getAgencyService, isRetiredService, retiredServiceSlugs } from '@/data/agencyServices';
import { generateMetadata as makeMetadata } from '@/utils/generateMetaData';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...agencyServices.map((service) => service.slug), ...retiredServiceSlugs].map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getAgencyService(slug);
  if (!service) {
    return {};
  }
  return makeMetadata(`${service.title} | Arlo Technologies`, service.description, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  if (isRetiredService(slug)) {
    permanentRedirect('/services');
  }
  const service = getAgencyService(slug);
  if (!service) {
    notFound();
  }

  return (
    <main className="bg-background-1 dark:bg-background-6 pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="main-container">
        <div className="mx-auto max-w-4xl space-y-10">
          <div className="space-y-5">
            <Link href="/services" className="text-sm font-semibold hover:underline">All services</Link>
            <h1>{service.title}</h1>
            <p className="max-w-2xl">{service.description}</p>
            <p className="max-w-2xl">{service.fit}</p>
            <Link href="/contact-us#contact-form" className="btn btn-primary">Discuss your project</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <h2 className="text-xl font-semibold">What to bring</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">{service.inputs.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <h2 className="text-xl font-semibold">How the work can run</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5">{service.stages.map((item) => <li key={item}>{item}</li>)}</ol>
            </section>
            <section className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <h2 className="text-xl font-semibold">What we’ll work through</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">{service.decisions.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <h2 className="text-xl font-semibold">Typical deliverables</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          </div>
          <section className="rounded-2xl bg-background-3 p-6 dark:bg-background-7">
            <h2 className="text-xl font-semibold">What this might look like</h2>
            <p className="mt-3">{service.example}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
