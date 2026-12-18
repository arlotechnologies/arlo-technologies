import { agencyServices } from '@/data/agencyServices';
import Link from 'next/link';

export default function Services() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20" aria-labelledby="services-heading">
        <div className="main-container">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <h1 id="services-heading">Software Engineering &amp; AI Services</h1>
            <p>Arlo Technologies helps teams design and build websites, web and mobile applications, and automation that fits their workflow.</p>
            <Link href="/contact-us#contact-form" className="btn btn-primary">Discuss your project</Link>
          </div>
        </div>
      </section>
      <section className="pb-16 lg:pb-24" aria-labelledby="advisory-heading">
        <div className="main-container">
          <h2 id="advisory-heading">Architecture and project planning</h2>
          <ul className="mt-8 grid list-none gap-5 sm:grid-cols-2">
            {agencyServices.map(({ slug, title, description }) => (
              <li key={slug} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
                <h3 className="text-xl font-semibold">
                  <Link href={`/services/${slug}`} className="hover:underline">{title}</Link>
                </h3>
                <p className="mt-2">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
