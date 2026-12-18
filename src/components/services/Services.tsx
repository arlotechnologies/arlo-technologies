import { agencyServices } from '@/data/agencyServices';
import Link from 'next/link';

export default function Services() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20" aria-labelledby="services-heading">
        <div className="main-container">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <h1 id="services-heading">Agentic AI &amp; technology services</h1>
            <p>Start with a workflow that costs your team time. We can help define which steps should be handled by rules, which need AI to interpret information, and which should stay with a person. Then we work out what has to connect, what to test, and who will run it after launch.</p>
            <Link href="/contact-us#contact-form" className="btn btn-primary">Discuss your project</Link>
          </div>
        </div>
      </section>
      <section className="pb-16 lg:pb-24" aria-labelledby="advisory-heading">
        <div className="main-container">
          <h2 id="advisory-heading">Architecture and project planning</h2>
          <p className="mt-3 max-w-3xl">If the problem is clear but the scope isn’t, start here. These services help you decide what to build, which systems need to connect, and what to test before changing production.</p>
          <ul className="mt-8 grid list-none gap-5 sm:grid-cols-2">
            {agencyServices.map(({ slug, title, description, fit }) => (
              <li key={slug} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
                <h3 className="text-xl font-semibold">
                  <Link href={`/services/${slug}`} className="hover:underline">{title}</Link>
                </h3>
                <p className="mt-2">{description}</p>
                <p className="mt-3 text-sm">{fit}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
