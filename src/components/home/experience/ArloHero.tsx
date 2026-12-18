'use client';

import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import styles from './ArloHero.module.css';

const rings = Array.from({ length: 11 }, (_, i) => i);

export default function ArloHero() {
  const object = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.15 });
  const reduce = useReducedMotion();
  const rotation = useMotionValue(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused || reduce) { return; }
    const angle = rotation.get() % 360;
    rotation.set(angle);
    const loop = animate(rotation, angle + 360, { duration: 32, ease: 'linear', repeat: Infinity });
    return () => loop.stop();
  }, [inView, paused, reduce, rotation]);

  function move(event: PointerEvent<HTMLElement>) {
    if (paused || reduce || event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) { return; }
    const box = event.currentTarget.getBoundingClientRect();
    object.current?.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - box.top) / box.height) * 13}deg`);
    object.current?.style.setProperty('--tilt-y', `${((event.clientX - box.left) / box.width - 0.5) * 18}deg`);
  }

  const reset = useCallback(() => {
    object.current?.style.removeProperty('--tilt-x');
    object.current?.style.removeProperty('--tilt-y');
  }, []);

  useEffect(() => {
    if (paused || reduce) { reset(); }
  }, [paused, reduce, reset]);

  function magnet(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) { return; }
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--move-x', `${(event.clientX - bounds.left - bounds.width / 2) * 0.06}px`);
    event.currentTarget.style.setProperty('--move-y', `${(event.clientY - bounds.top - bounds.height / 2) * 0.13}px`);
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-title" onPointerMove={move} onPointerLeave={reset}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span /> Independent design &amp; engineering studio</p>
          <h1 id="hero-title" className={styles.title}>Engineering the <em>extraordinary.</em></h1>
          <p className={styles.intro}>We design and build websites, software products, and automation for the work people need to do.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contact-us#contact-form" onPointerMove={magnet} onPointerLeave={(e) => {
              e.currentTarget.style.removeProperty('--move-x');
              e.currentTarget.style.removeProperty('--move-y');
            }}>Start a project <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12 12 4M5 4h7v7" /></svg></Link>
            <Link className={styles.secondary} href="/case-study">Explore our work <span aria-hidden="true">↗︎</span></Link>
          </div>
        </div>
        <div className={styles.stage} ref={stage} aria-hidden="true">
          <div className={styles.plinth} />
          <div className={styles.tilt} ref={object}>
            <motion.div className={styles.spin} data-hero-rotation="true" style={{ rotateY: rotation }}>
              <div className={styles.sculpture}>
                {rings.map((i) => (
                  <div key={i} className={styles.ring} style={{ transform: `translateZ(${(i - 5) * 10}px) rotateZ(${i * 10 - 50}deg) rotateX(${i * 4 - 20}deg)` }} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
        <button type="button" className={styles.motionToggle} onClick={() => setPaused(value => !value)}>
          {paused ? 'Play motion' : 'Pause motion'}
        </button>
      </div>
    </section>
  );
}
