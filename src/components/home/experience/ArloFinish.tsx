"use client";

import HeadingAccent from "./HeadingAccent";
import Link from "next/link";
import { type PointerEvent, useState } from "react";
import { StatementOrbit } from "./ArloDecorativeMotion";
import styles from "./ArloFinish.module.css";

const tools = [
  ["Figma", "/images/home-tech-figma.svg"],
  ["TypeScript", "/images/icons/typescript.svg"],
  ["Next.js", "/images/icons/nextdotjs.svg"],
  ["Supabase", "/images/icons/supabase.svg"],
  ["Cloudflare", "/images/icons/cloudflare.svg"],
  ["Vercel", "/images/icons/vercel.svg"],
  ["Firebase", "/images/icons/firebase.svg"],
  ["WordPress", "/images/icons/wordpress.svg"],
] as const;

export function TechnologyMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={styles.ecosystem} aria-labelledby="arlo-ecosystem">
      <div className={styles.ecosystemHead}>
        <div>
          <p className={styles.eyebrow}>Our technology stack</p>
          <h2 id="arlo-ecosystem">Tools we build with</h2>
        </div>
        <button className={styles.pause} type="button" onClick={() => setPaused(!paused)}>
          {paused ? "Play animation" : "Pause animation"}
        </button>
      </div>
      <div className={styles.mask}>
        <div className={styles.track} data-paused={paused}>
          {[0, 1].map((copy) => (
            <ul className={styles.tools} aria-hidden={copy === 1 ? true : undefined} key={copy}>
              {tools.map(([name, file]) => (
                <li key={file}>
                  <span className={styles.logo} style={{ maskImage: `url("${file}")` }} aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatementCTA() {
  const moveBackdrop = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) { return; }
    const section = event.currentTarget;
    const bounds = section.getBoundingClientRect();
    section.style.setProperty("--cta-x", (event.clientX - bounds.left) + "px");
    section.style.setProperty("--cta-y", (event.clientY - bounds.top) + "px");
  };
  return (
    <section className={styles.statement} style={{ position: "relative", isolation: "isolate" }} aria-labelledby="arlo-statement" onPointerMove={moveBackdrop}>
      <StatementOrbit />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Where to start</p>
        <h2 id="arlo-statement" data-arlo-display-heading>Where does work get <HeadingAccent>stuck?</HeadingAccent></h2>
        <p className={styles.intro}>Tell us where a request is missed, repeated, or handed off without an owner. We’ll start by looking at that workflow.</p>
        <Link className={styles.cta} href="/contact-us#contact-form">
          Discuss a workflow <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
