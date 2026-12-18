import HeadingAccent from './HeadingAccent';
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
            <h2 id="arlo-mission-title" data-arlo-display-heading className={`${s.display} ${s.revealWords}`}><span>Put AI to <HeadingAccent>work</HeadingAccent></span>{' '}<span>where work gets stuck.</span></h2>
            <Link href="/about" className={s.link}>About Arlo <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={s.principles}>
            <article><p className={s.label}>01 / Mission</p><h3>Make the next step clear.</h3><p>A customer message shouldn’t sit in an inbox because nobody knows who owns it. Our focus is the work after the message: understand the request, use the right information, and move it to the next person or action.</p></article>
            <article><p className={s.label}>02 / Vision</p><h3>Make AI useful across everyday work.</h3><p>We’re starting with customer conversations and follow-up. Our goal is to handle routine steps across tools while people stay in control of the decisions that matter.</p></article>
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
        <div className={s.halo}><div className={s.planet} /></div>
        <div className={s.scrim} />
      </div>
      <div className={s.wrap}>
        <p className={s.label}>The engineering perspective</p>
        <h2 id="arlo-parallax-title" data-arlo-display-heading className={s.display}>A conversation is only the <HeadingAccent>start.</HeadingAccent></h2>
        <p className={s.filmText}>The value is in what happens next.</p>
      </div>
    </section>
  );
}

const tiles = [
  {key:'context', title:'Use the right information.', copy:'Work from approved sources and flag missing or conflicting details.', src:'service-ai-automation.webp', href:'/use-case', link:'Explore agent use cases'},
  {key:'decisions', title:'Choose the right next step.', copy:'Decide which requests can be routed, which need a draft, and which need a person.', src:'service-web-engineering.webp', href:'/features', link:'Scope an agent workflow'},
  {key:'permissions', title:'Set limits before taking action.', copy:'Define which tools an agent can use and when it needs approval.', src:'service-mobile-security.webp', href:'/security', link:'Explore security considerations'},
  {key:'recovery', title:'Make failures visible.', copy:'Give operators a way to see what stopped, correct it, and take over.', src:'service-cloud-advisory.webp', href:'/whitepaper/building-reliable-ai-agents-for-real-world-workflows', link:'Read the agent reliability guide'},
];

export function InnovationSection() {
  return (
    <section id="innovation" className={s.section} aria-labelledby="arlo-innovation-title">
      <div className={s.wrap}>
        <p className={s.label}>The disciplines</p>
        <div className={s.split}>
          <h2 id="arlo-innovation-title" data-arlo-display-heading className={s.display}>Give agents a clear <HeadingAccent>job.</HeadingAccent></h2>
          <p>Decide what the agent should do, what it needs to know, and when a person should take over.</p>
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
