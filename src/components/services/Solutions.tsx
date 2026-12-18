import Link from 'next/link';

const examples = [
  { title: 'Connect business workflows', description: 'Map the steps that consume staff time, then build links between the tools and data they already use.', filter: 'ai-agents' },
  { title: 'Build a better web platform', description: 'Replace manual handoffs and fragmented interfaces with a responsive, maintainable platform.', filter: 'web-dev' },
  { title: 'Design for your industry', description: 'Start with the constraints of your business and design the workflow around them, not a generic dashboard.', filter: 'industry-solutions' },
];

export default function Solutions() {
  return (
    <section aria-labelledby="practical-solutions" className="py-16 lg:py-24">
      <div className="main-container">
        <h2 id="practical-solutions">From services to real use cases</h2>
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
