import Image from 'next/image';

const capabilities = [
  { title: 'Web engineering', text: 'Responsive websites and applications built around the people who will use them.', file: 'service-web-engineering' },
  { title: 'UI and UX design', text: 'Clear user journeys, reusable interface components, and prototypes you can test.', file: 'service-ui-ux' },
  { title: 'AI and automation', text: 'Connected workflows that reduce repetitive work without hiding the steps that need human review.', file: 'service-ai-automation' },
  { title: 'Mobile and offline security', text: 'Mobile experiences that can work offline and keep sensitive information close to the device.', file: 'service-mobile-security' },
  { title: 'Cloud architecture', text: 'Infrastructure designed around your current workload and what it will need as it grows.', file: 'service-cloud-advisory' },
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
