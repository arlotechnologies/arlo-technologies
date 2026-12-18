import { clientProjects } from '@/data/clientProjectsData';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';
import LineExpand from './LineExpand';

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-[150px] pb-16 lg:pt-[234px] lg:pb-[100px]" id="hero">
      <LineExpand />
      <div className="main-container mb-[80px] lg:mb-[100px]">
        <div className="space-y-12 text-center">
          <div className="space-y-4">
            <RevealAnimation delay={0.2}>
              <h1 className="mx-auto w-full max-w-[886px]">Ideas Into Innovation. Technology Into Impact.</h1>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mx-auto w-full max-w-[700px]">
                We build intelligent products, modern software, and digital experiences that turn ambitious ideas into
                meaningful solutions.
              </p>
            </RevealAnimation>
          </div>
          <ul className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <RevealAnimation delay={0.3} direction="left" offset={50}>
              <li className="w-full sm:w-auto">
                <LinkButton
                  href="/projects"
                  className="btn btn-pair-left btn-md md:btn-xl w-[90%] md:w-auto shadow-md">
                  Explore Our Work
                </LinkButton>
              </li>
            </RevealAnimation>
            <RevealAnimation delay={0.5} direction="left" offset={60}>
              <li className="w-full sm:w-auto">
                <LinkButton
                  href="#contact"
                  className="btn btn-pair-right btn-md md:btn-xl w-[90%] md:w-auto shadow-md">
                  Let&apos;s Talk
                </LinkButton>
              </li>
            </RevealAnimation>
          </ul>
        </div>
      </div>
      <RevealAnimation delay={0.2} offset={40}>
        <ul aria-label="Selected client project previews" className="main-container grid grid-cols-1 gap-5 md:grid-cols-3">
          {clientProjects.slice(0, 3).map((project, index) => (
            <li key={project.id} className="min-w-0">
              <Link href={`/case-study/${project.id}`} className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900">
                <div className="aspect-[2/1] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <picture>
                    <source media="(min-width: 1280px)" srcSet={project.thumbnail} />
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized screenshot, served directly */}
                    <img src={project.thumbnail.replace('-1440.webp', '-640.webp')} alt="" decoding="async" loading={index === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover object-top" />
                  </picture>
                </div>
                <div className="px-5 py-4">
                  <p className="font-semibold !text-slate-900 dark:!text-white">{project.name}</p>
                  <p className="text-sm !text-slate-600 dark:!text-slate-300">{project.category}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </RevealAnimation>
    </section>
  );
};

export default Hero;
