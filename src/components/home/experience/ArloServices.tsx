'use client';

import HeadingAccent from './HeadingAccent';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import s from './ArloServices.module.css';

const services = [
  ['ai', 'AI agents & workflow automation', 'Scope one outcome, the tools and data an agent can access, and the checks required before it takes action.', 'service-ai-automation', '/use-case'],
  ['cloud', 'Cloud, data & integrations', 'Connect business systems and data sources. Decide who owns the data and what should happen when a tool is unavailable.', 'service-cloud-advisory', '/services/cloud-integration'],
  ['web', 'Web applications', 'Build the customer or operator interface people use to submit, review, and resolve requests.', 'service-web-engineering', '/services'],
  ['mobile', 'Mobile applications', 'Build for work away from a desk. Decide which steps need to work offline and what can wait for a connection.', 'service-mobile-security', '/services'],
  ['design', 'Product design', 'Map the workflow and test the riskiest step before committing to a full build.', 'service-ui-ux', '/services/business-analysis'],
] as const;

export default function ArloServices() {
  const frame = useRef<HTMLDivElement>(null);

  const move = (direction: number) => {
    const viewport = frame.current;
    if (!viewport) { return; }
    const cards = viewport.querySelectorAll<HTMLElement>('li');
    const snap = cards.length >= 2 ? cards[1].offsetLeft - cards[0].offsetLeft : viewport.clientWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    viewport.scrollBy({ left: direction * snap, behavior: reduced ? 'instant' : 'smooth' });
  };

  return (
    <section id="services" className={s.section} aria-labelledby="arlo-services-title">
      <div className={s.stage}>
        <header className={s.header}>
          <div><p className={s.label}>Engineering services / 01–05</p><h2 id="arlo-services-title" data-arlo-display-heading>What we <HeadingAccent>do</HeadingAccent></h2></div>
          <p>Need to connect your inbox, business data, or internal tools? We help scope agent workflows, build software, and integrate it with the systems your team already uses.</p>
        </header>
        <div id="arlo-services-panels" className={s.frame} ref={frame}>
          <ol className={s.track}>
            {services.map(([id, title, description, image, href], i) => (
              <li key={id} data-service={id} className={s.panel}>
                <div className={s.copy}>
                  <p className={s.label}>0{i+1} / SERVICES</p>
                  <h3>{title}</h3><p>{description}</p>
                  <Link className={s.link} href={href}>Explore {title.toLowerCase()} <span aria-hidden="true">↗</span></Link>
                </div>
                <div className={s.art}><Image src={'/images/arlo-editorial/v1/' + image + '.webp'} alt="" fill unoptimized sizes="(min-width: 1024px) 50vw, 100vw" /></div>
              </li>
            ))}
          </ol>
        </div>
        <div className={s.footer}><div className={s.controls}><button type="button" aria-label="Previous service" aria-controls="arlo-services-panels" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next service" aria-controls="arlo-services-panels" onClick={() => move(1)}>→</button></div><Link href="/services" className={s.link}>View technology services <span aria-hidden="true">↗</span></Link></div>
      </div>
    </section>
  );
}
