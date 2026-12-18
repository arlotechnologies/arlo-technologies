import Link from 'next/link';

const examples = [
  { title: 'Connect business workflows', description: 'Illustrative example: send website inquiries to a shared queue with a named owner. Keep incomplete inquiries visible instead of dropping them.', filter: 'ai-agents' },
  { title: 'Build a better web platform', description: 'Illustrative example: redesign an online catalog so visitors can find an item, compare options, and reach an inquiry or checkout from a phone.', filter: 'web-dev' },
  { title: 'Design for your industry', description: 'Illustrative example: give an operations team a single view of requests awaiting approval, with a clear path into the underlying record.', filter: 'industry-solutions' },
];

export default function Solutions() {
  return (
    <section aria-labelledby="practical-solutions" className="py-16 lg:py-24">
      <div className="main-container">
        <h2 id="practical-solutions">Where to start</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {examples.map(({ title, description, filter }) => (
            <article key={filter} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2">{description}</p>
            </article>
          ))}
        </div>
        <Link href="/case-study" className="mt-8 inline-flex font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300">
          Explore case studies
        </Link>
      </div>
    </section>
  );
}
