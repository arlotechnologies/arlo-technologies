'use client';

import HeadingAccent from './HeadingAccent';
import { useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';
import type { mountInfinityScene } from './ArloInfinityScene';
import styles from './ArloHero.module.css';

const preference = '(prefers-reduced-motion: reduce)';
const prefersReducedMotion = () => window.matchMedia(preference).matches;
const subscribe = (change: () => void) => {
  const media = window.matchMedia(preference);
  media.addEventListener('change', change);
  return () => media.removeEventListener('change', change);
};

export default function ArloHero() {
  const stage = useRef<HTMLDivElement>(null);
  const canvasHost = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof mountInfinityScene> | null>(null);
  const inView = useInView(stage, { amount: 0.15 });
  const reduce = useSyncExternalStore(subscribe, prefersReducedMotion, () => true);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const playing = ready && inView && !paused && !reduce;

  useEffect(() => {
    if (inView && !reduce) { setRequested(true); }
  }, [inView, reduce]);

  useEffect(() => {
    const host = canvasHost.current;
    if (!requested || reduce || !host) { return; }

    let stopped = false;
    let mounted: ReturnType<typeof mountInfinityScene> | null = null;
    const darkMode = () => mounted?.setDark(document.documentElement.classList.contains('dark'));
    const theme = new MutationObserver(darkMode);
    const contextLost = () => {
      mounted?.dispose();
      scene.current = null;
      mounted = null;
      setReady(false);
    };
    host.addEventListener('webglcontextlost', contextLost, true);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    void import('./ArloInfinityScene').then(({ mountInfinityScene: mount }) => {
      if (stopped) { return; }
      mounted = mount(host);
      scene.current = mounted;
      darkMode();
      setReady(true);
    }).catch(() => {
      if (!stopped) { setReady(false); }
    });

    return () => {
      stopped = true;
      theme.disconnect();
      host.removeEventListener('webglcontextlost', contextLost, true);
      scene.current = null;
      mounted?.dispose();
      setReady(false);
    };
  }, [requested, reduce]);

  useEffect(() => {
    const sync = () => scene.current?.setActive(playing && document.visibilityState === 'visible');
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [playing]);

  function move(event: PointerEvent<HTMLElement>) {
    if (!playing || event.pointerType !== 'mouse') { return; }
    const box = event.currentTarget.getBoundingClientRect();
    scene.current?.setPointer(2 * (event.clientX - box.left) / box.width - 1, 1 - 2 * (event.clientY - box.top) / box.height);
  }

  function magnet(event: PointerEvent<HTMLAnchorElement>) {
    if (reduce || event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) { return; }
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--move-x', `${(event.clientX - bounds.left - bounds.width / 2) * 0.06}px`);
    event.currentTarget.style.setProperty('--move-y', `${(event.clientY - bounds.top - bounds.height / 2) * 0.13}px`);
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-title" onPointerMove={move} onPointerLeave={() => scene.current?.setPointer(0, 0)}>
      <div className={styles.eclipse} aria-hidden="true" />
      <div className={styles.stars} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span /> Agentic AI &amp; software engineering</p>
          <h1 id="hero-title" className={styles.title}>AI that moves <em>work <HeadingAccent>forward.</HeadingAccent></em></h1>
          <p className={styles.intro}>We’re building an ecosystem of AI products to help businesses understand customer requests, decide what happens next, and take the next step with people in control.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/products" onPointerMove={magnet} onPointerLeave={(event) => {
              event.currentTarget.style.removeProperty('--move-x');
              event.currentTarget.style.removeProperty('--move-y');
            }}>
              Explore the ecosystem <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12 12 4M5 4h7v7" /></svg>
            </Link>
            <Link className={styles.secondary} href="/contact-us#contact-form">Discuss a workflow <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12 12 4M5 4h7v7" /></svg></Link>
          </div>
        </div>
        <div className={styles.stage} ref={stage} data-arlo-infinity data-scene={ready && !reduce ? 'webgl' : 'static'} data-motion={playing ? 'playing' : 'still'}>
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.plinth} />
            <div className={styles.fallback}>
              <Image src="/images/arlo-infinity.svg" alt="" fill sizes="(max-width: 900px) 83vw, 48vw" loading="eager" unoptimized />
            </div>
            <div className={styles.canvasHost} ref={canvasHost} />
            <span className={styles.formLabel}>Visual study 01 / Continuity</span>
          </div>
          {ready && !reduce && (
            <button type="button" className={styles.motionToggle} onClick={() => setPaused(value => !value)}>
              {paused ? 'Play motion' : 'Pause motion'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
