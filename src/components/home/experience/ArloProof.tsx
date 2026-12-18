import { getAllCaseStudies } from '@/data/caseStudies';
import Image from 'next/image';
import Link from 'next/link';
import styles from './ArloProof.module.css';

const projectOrder = ['raveena-sarees', 'career-corner-india', 'revengo', 'noble-scientific-solutions'];

const stages = [
  ['Discover', 'Agree on the audience, the problem and what a useful first release needs to do.'],
  ['Design', 'Map the main journeys and prototype the decisions users need to make.'],
  ['Engineer', 'Build the interface and integrations in sections that can be reviewed and tested.'],
  ['Launch & learn', 'Check the key flows before release and turn real feedback into the next iteration.'],
];

export function SelectedWorkSection() {
  const projects = getAllCaseStudies();
  const selected = projectOrder.flatMap((slug) => projects.filter((project) => project.slug === slug));

  return (
    <section id="work" aria-labelledby="arlo-work-title" className={styles.band}>
      <div className={styles.inner}>
        <header className={styles.split}>
          <div><p className={styles.eyebrow}>Selected work</p><h2 id="arlo-work-title">Different audiences.<br />Different design decisions.</h2></div>
          <Link className={styles.link} href="/case-study">Browse all case studies <span aria-hidden="true">↗</span></Link>
        </header>
        <div className={styles.work}>
          {selected.map((project) => (
            <article key={project.slug} className={styles.project}>
              <Link href={`/case-study/${project.slug}`} className={styles.tile}>
                <div className={styles.image}>
                  <Image src={project.thumbnail} alt="" fill unoptimized sizes="(max-width: 720px) 100vw, 58vw" />
                </div>
                <div className={styles.projectText}>
                  <p className={styles.eyebrow}>{project.categoryLabel} · Portfolio artwork</p>
                  <h3>{project.title} <span aria-hidden="true">↗</span></h3>
                  <p>{project.narrative.focus}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="process" aria-labelledby="arlo-process-title" className={`${styles.band} ${styles.lineBand}`}>
      <div className={`${styles.inner} ${styles.process}`}>
        <header className={styles.processHeading}>
          <p className={styles.eyebrow}>Engineering process</p>
          <h2 id="arlo-process-title">From first question to first release.</h2>
        </header>
        <ol className={styles.stages}>
          {stages.map(([title, body], i) => (
            <li key={title}><span aria-hidden="true">0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section id="trust" aria-labelledby="arlo-trust-title" className={`${styles.band} ${styles.lineBand}`}>
      <div className={`${styles.inner} ${styles.split}`}>
        <header><p className={styles.eyebrow}>Trust &amp; impact</p><h2 id="arlo-trust-title">Work you can look at.</h2></header>
        <div className={styles.trust}>
          <p>Our case studies explain who each project serves, what the public work shows and what we could verify.</p>
          <Link href="/case-study" className={styles.link}>Read the case studies <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
