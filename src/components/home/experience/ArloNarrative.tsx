import Image from 'next/image';
import Link from 'next/link';
import s from './ArloNarrative.module.css';

const art = '/images/arlo-editorial/v1';

export function MissionSection() {
  return (
    <section id="mission" className={s.section} aria-labelledby="arlo-mission-title">
      <div className={s.wrap}>
        <p className={s.label}>Purpose and direction</p>
        <div className={s.split}>
          <div>
            <h2 id="arlo-mission-title" className={`${s.display} ${s.revealWords}`}><span>Make</span>{' '}<span>technology</span>{' '}<em>useful.</em></h2>
            <Link href="/about" className={s.link}>About Arlo <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={s.principles}>
            <article><p className={s.label}>01 / Mission</p><h3>Make hard work easier.</h3><p>We build software that helps people finish important tasks with fewer handoffs, less guesswork, and more control.</p></article>
            <article><p className={s.label}>02 / Vision</p><h3>Build for the people who use it.</h3><p>We want products that are easier to understand and maintain, and can grow without complicating everyday work.</p></article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ParallaxSection() {
  return (
    <section className={s.film} id="engineering-approach" aria-labelledby="arlo-parallax-title">
      <div className={s.stage} aria-hidden="true">
        <div className={s.moving}><Image src={art + '/service-cloud-advisory.webp'} alt="" fill sizes="100vw" /></div>
        <div className={s.scrim} />
      </div>
      <div className={s.wrap}>
        <p className={s.label}>The engineering perspective</p>
        <h2 id="arlo-parallax-title" className={s.display}>The simplest thing should <em>stay simple.</em></h2>
        <p className={s.filmText}>Good architecture makes room to grow without asking the user to think about what happens behind the screen.</p>
      </div>
    </section>
  );
}

const tiles = [
  {key:'intelligent-systems', title:'Automation with oversight.', copy:'Connect repetitive work across tools, give people a clear review point, and make exceptions visible.', src:'service-ai-automation.webp', href:'/use-case', link:'Explore automation use cases'},
  {key:'product-engineering', title:'Software people can navigate.', copy:'Build around the task first, from a clear first screen to a dependable finish.', src:'service-web-engineering.webp', href:'/case-study', link:'See engineering projects'},
  {key:'local-first', title:'Keep essential work close.', copy:'Sanraksha is the Android vault project. Check which vault workflows it is designed to support on-device.', src:'service-mobile-security.webp', href:'/sanraksha', link:'Explore Sanraksha'},
];

export function InnovationSection() {
  return (
    <section id="innovation" className={s.section} aria-labelledby="arlo-innovation-title">
      <div className={s.wrap}>
        <p className={s.label}>The disciplines</p>
        <div className={s.split}>
          <h2 id="arlo-innovation-title" className={s.display}>Good ideas, <em>built to work.</em></h2>
          <p>What matters is how an idea holds up when it meets real people, real data, and an ordinary workday.</p>
        </div>
        <div className={s.bento}>
          {tiles.map((tile, i) => (
            <article key={tile.key} className={s.tile}>
              <div className={s.tileCopy}>
                <p className={s.label}>0{i+1} / {tile.key.replaceAll('-', ' ')}</p>
                <h3>{tile.title}</h3>
                <p>{tile.copy}</p>
                <Link href={tile.href} className={s.link}>{tile.link} <span aria-hidden="true">↗</span></Link>
              </div>
              <div className={s.tileArt}><Image src={art + '/' + tile.src} alt="" fill sizes="(max-width:760px) 100vw, 48vw" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
