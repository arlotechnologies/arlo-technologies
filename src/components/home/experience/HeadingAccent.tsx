import type { ReactNode } from 'react';
import styles from './HeadingAccent.module.css';

export default function HeadingAccent({ children }: { children: ReactNode }) {
  return <span className={styles.accent} data-arlo-heading-accent>{children}</span>;
}
