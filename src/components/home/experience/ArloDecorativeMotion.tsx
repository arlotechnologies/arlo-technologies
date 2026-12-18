"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { type ReactNode, useRef, useSyncExternalStore } from "react";
import styles from "./ArloDecorativeMotion.module.css";

const preference = "(prefers-reduced-motion: no-preference)";
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(preference);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const shouldAnimate = () => window.matchMedia(preference).matches;
const initiallyStatic = () => false;

function useDecorativeMotion() {
  return useSyncExternalStore(subscribe, shouldAnimate, initiallyStatic);
}

export function ProductArtMotion({ children }: { children: ReactNode }) {
  const artwork = useRef<HTMLDivElement>(null);
  const enabled = useDecorativeMotion();
  const { scrollYProgress } = useScroll({ target: artwork, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["4.5%", "-4.5%"]);

  return (
    <div ref={artwork} className={styles.artwork}>
      <motion.div className={styles.artworkLayer} style={enabled ? { y, scale: 1.10 } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}

export function StatementOrbit() {
  const enabled = useDecorativeMotion();
  const orbit = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: orbit, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-36, 38]);
  const rotateInner = useTransform(scrollYProgress, [0, 1], [34, -42]);
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <div ref={orbit} className={styles.orbit} aria-hidden="true">
      <motion.div className={styles.orbitTrack} style={enabled ? { rotate, y } : undefined}>
        <span />
      </motion.div>
      <motion.div className={styles.orbitTrackInner} style={enabled ? { rotate: rotateInner } : undefined} />
    </div>
  );
}
