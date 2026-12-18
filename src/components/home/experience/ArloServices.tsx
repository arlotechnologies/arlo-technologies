'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import s from './ArloServices.module.css';

const services = [
  ['ai', 'AI agents & workflow automation', 'Scope one outcome, the tools and data an agent can access, and the checks required before it takes action.', 'service-ai-automation', '/use-case'],
  ['cloud', 'Cloud, data & integrations', 'Connect business systems and data sources. Decide who owns the data and what should happen when a tool is unavailable.', 'service-cloud-advisory', '/services/cloud-integration'],
  ['web', 'Web applications', 'Build the customer or operator interface people use to submit, review, and resolve requests.', 'service-web-engineering', '/services'],
  ['mobile', 'Mobile applications', 'Build for work away from a desk. Decide which steps need to work offline and what can wait for a connection.', 'service-mobile-security', '/services'],
  ['design', 'Product design', 'Map the workflow and test the riskiest step before committing to a full build.', 'service-ui-ux', '/services/business-analysis'],
] as const;

export default function ArloServices() {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const meter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const [pinned, viewport, rail, indicator] = [stage.current, frame.current, track.current, meter.current];
    if (!pinned || !viewport || !rail || !indicator || navigator.maxTouchPoints > 0) { return; }
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(min-width: 1024px) and (min-height: 750px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      pinned.dataset.pinned = 'true';
      if (pinned.getBoundingClientRect().height > window.innerHeight - 80) {
        delete pinned.dataset.pinned;
        return;
      }
      const distance = () => Math.max(0, rail.scrollWidth - viewport.clientWidth);
      const tween = gsap.to(rail, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinned,
          start: 'top 80px',
          end: () => '+=' + Math.max(1, distance()),
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: self => { indicator.style.transform = 'scaleX(' + self.progress + ')'; },
        },
      });
      const onFocus = (event: FocusEvent) => {
        const el = event.target;
        const st = tween.scrollTrigger;
        if (!(el instanceof HTMLElement) || !st || !distance()) { return; }
        const item = el.closest('li');
        if (!item) { return; }
        const bounds = viewport.getBoundingClientRect();
        const box = el.getBoundingClientRect();
        if (box.left < bounds.left || box.right > bounds.right) {
          const progress = gsap.utils.clamp(0, 1, item.offsetLeft / distance());
          st.scroll(st.start + (st.end - st.start) * progress);
          ScrollTrigger.update();
        }
      };
      rail.addEventListener('focusin', onFocus);
      return () => {
        rail.removeEventListener('focusin', onFocus);
        delete pinned.dataset.pinned;
        indicator.style.removeProperty('transform');
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section id="services" className={s.section} aria-labelledby="arlo-services-title">
      <div className={s.stage} ref={stage}>
        <header className={s.header}>
          <div><p className={s.label}>Engineering services / 01–05</p><h2 id="arlo-services-title">Build around the workflow.</h2></div>
          <p>Need to connect your inbox, business data, or internal tools? We help scope agent workflows, build software, and integrate it with the systems your team already uses.</p>
        </header>
        <div className={s.frame} ref={frame}>
          <ol className={s.track} ref={track}>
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
        <div className={s.footer}><div className={s.meter} aria-hidden="true"><span ref={meter} /></div><Link href="/services" className={s.link}>View technology services <span aria-hidden="true">↗</span></Link></div>
      </div>
    </section>
  );
}
