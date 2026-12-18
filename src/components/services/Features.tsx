import Image from 'next/image';

const capabilities = [
  { title: 'AI agents and workflow automation', text: 'Scope one outcome, the tools and data an agent can access, and the checks required before it takes action.', file: 'service-ai-automation' },
  { title: 'Cloud, data, and integrations', text: 'Connect APIs, business systems, and data sources. Plan for permissions, retries, and what happens when a dependency is unavailable.', file: 'service-cloud-advisory' },
  { title: 'Web and mobile applications', text: 'Build the customer or operator interface people use to submit, review, and resolve work.', file: 'service-web-engineering' },
  { title: 'Product discovery and design', text: 'Map the workflow and test the riskiest step before committing to a full build.', file: 'service-ui-ux' },
  { title: 'Reliability and recovery', text: 'Define what operators can see, how they can intervene, and how the team recovers from an incomplete or incorrect action.', file: 'service-mobile-security' },
];

export default function Features() {
  return (
    <section aria-labelledby="engineering-capabilities" className="py-16 lg:py-24">
      <div className="main-container">
        <h2 id="engineering-capabilities">What we build</h2>
        <ul className="mt-8 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, text, file }) => (
            <li key={file} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
              <div className="relative aspect-[3/2] bg-stone-100">
                <Image src={`/images/arlo-editorial/v1/${file}.webp`} alt="" fill unoptimized className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
