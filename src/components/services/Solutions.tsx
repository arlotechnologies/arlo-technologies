import Link from 'next/link';

const examples = [
  { title: 'Connect business workflows', description: 'Illustrative example: identify the topic of a website inquiry and suggest an owner. Keep unclear requests visible for staff review.', filter: 'ai-agents' },
  { title: 'Build a better web platform', description: 'Illustrative example: redesign an online catalog so visitors can find an item, compare options, and reach an inquiry or checkout from a phone.', filter: 'web-dev' },
  { title: 'Design for your industry', description: 'Illustrative example: give an operations team a single view of requests awaiting approval, with a clear path into the underlying record.', filter: 'industry-solutions' },
];

export default function Solutions() {
  return (
    <section aria-labelledby="practical-solutions" className="py-16 lg:py-24">
      <div className="main-container">
        <h2 id="practical-solutions">Examples to start with</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {examples.map(({ title, description, filter }) => (
            <article key={filter} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2">{description}</p>
            </article>
          ))}
        </div>
        <Link href="/use-case" className="mt-8 inline-flex font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300">
          Explore illustrative use cases
        </Link>
      </div>
    </section>
  );
}
