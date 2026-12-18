import Image from 'next/image';

const capabilities = [
  { title: 'Web engineering', text: 'Define the key pages and tasks first, then build responsive layouts, forms, and publishing workflows around them. For a store, agree how checkout, stock, and order handling should work.', file: 'service-web-engineering' },
  { title: 'UI and UX design', text: 'Map a task from first click to completion. Test a prototype against that task; hand off reusable components and the empty, error, and success states that need to be built.', file: 'service-ui-ux' },
  { title: 'AI and automation', text: 'Pick one repetitive process, map input and output, then decide which steps can run on rules and which need review. Test ambiguous inputs and failures before expanding.', file: 'service-ai-automation' },
  { title: 'Mobile and offline security', text: 'Design the screens and data flows around real phone use. When offline access matters, decide what stays on-device, what syncs later, and what happens if edits conflict.', file: 'service-mobile-security' },
  { title: 'Cloud architecture', text: 'Choose hosting around the application, data, and team operating it. Plan environment separation, backups, monitoring, and how to roll back a release before cutover.', file: 'service-cloud-advisory' },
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
