import Image from 'next/image';
import Link from 'next/link';

const focus = [
  { title: 'Clear scope', text: 'Agree on the problem, the first release, and what can wait.' },
  { title: 'Practical design', text: 'Design for the people who will use the software and the devices they work with.' },
  { title: 'Maintainable engineering', text: 'Discuss integrations, handoff, and maintenance before the build starts.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="about-delivery">
      <div className="main-container grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-5">
          <span className="badge badge-green">Our approach</span>
          <h2 id="about-delivery">Start with the work the software needs to do</h2>
          <ul className="space-y-4">
            {focus.map(({ title, text }) => (
              <li key={title}>
                <strong className="block">{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <Link href="/case-study" className="btn btn-primary btn-md">See selected client work</Link>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
          <Image src="/images/arlo-editorial/v1/service-ui-ux.webp" alt="" fill unoptimized className="object-cover" />
        </div>
      </div>
    </section>
  );
}
