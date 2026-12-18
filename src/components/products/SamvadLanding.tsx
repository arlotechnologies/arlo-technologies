'use client';

import EditorialArtwork from '@/components/shared/EditorialArtwork';
import RevealAnimation from '@/components/animation/RevealAnimation';
import Link from 'next/link';
import { SamvadLogo } from './ProductLogos';
import { ProductLegalBar } from './ProductLegalBar';

const LIVE_URL = 'https://samvad-messenger.web.app/';

const visionPillars = [
  {
    title: 'Accessible',
    description: 'Communication should be simple and available across digital environments.',
  },
  {
    title: 'Secure',
    description: 'Privacy and data protection should be fundamental principles.',
  },
  {
    title: 'Connected',
    description: 'People should be able to communicate and share seamlessly.',
  },
  {
    title: 'Intuitive',
    description: 'Technology should make everyday interactions easier.',
  },
  {
    title: 'Innovative',
    description: 'Continuous improvements should create better communication experiences.',
  },
];

const capabilities = [
  {
    num: '01',
    title: 'Real-Time Messaging',
    description:
      'A communication experience focused on smooth conversations and responsive interactions, helping users stay connected.',
  },
  {
    num: '02',
    title: 'Personal Conversations',
    description:
      'A dedicated messaging experience for private, individual interactions and everyday communication.',
  },
  {
    num: '03',
    title: 'Group Communication',
    description:
      'A collaborative communication environment that brings multiple people together in shared conversations.',
  },
  {
    num: '04',
    title: 'Media and File Sharing',
    description:
      'A communication experience designed to support sharing digital content and information within conversations.',
  },
  {
    num: '05',
    title: 'Voice and Video Communication',
    description:
      'A foundation for expanding beyond text-based conversations into richer, more interactive communication experiences.',
  },
  {
    num: '06',
    title: 'User-Centric Interface',
    description:
      'A clean, intuitive interface designed to make navigation, conversations and everyday interactions straightforward.',
  },
];

const securityPriorities = [
  'Secure account authentication and access management.',
  'Protection of user information and account data.',
  'Secure communication infrastructure.',
  'Responsible handling of personal information.',
  'Continuous improvements to application security.',
  'Privacy-focused architecture and development practices.',
];

const engineeringDirection = [
  'Modern web application architecture.',
  'Cloud-based infrastructure.',
  'Real-time communication capabilities.',
  'Database-driven application services.',
  'Secure authentication workflows.',
  'Scalable backend architecture.',
  'Responsive and accessible user experiences.',
];

const designPrinciples = [
  'Minimal and distraction-free interfaces.',
  'Clean visual hierarchy.',
  'Comfortable light-themed design.',
  'Intuitive navigation.',
  'Consistent interaction patterns.',
  'Responsive experiences across screen sizes.',
];

const SamvadLanding = () => {
  return (
    <div className="bg-background-3 dark:bg-background-7 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-[130px] pb-16 lg:pt-[180px] lg:pb-24">
        <div className="main-container">
          <RevealAnimation delay={0.05}>
            <div className="mb-8">
              <Link
                href="/products"
                className="text-tagline-2 text-secondary/70 hover:text-primary-600 dark:text-accent/70 dark:hover:text-primary-400 inline-flex items-center gap-2 font-medium transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="size-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
                Back to Products
              </Link>
            </div>
          </RevealAnimation>

          <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 relative overflow-hidden rounded-[28px] border p-8 shadow-sm sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-blue-600/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <RevealAnimation delay={0.1}>
                  <div className="flex flex-wrap items-center gap-3">
                    <SamvadLogo className="size-14 rounded-2xl shadow-md" />
                    <span className="badge badge-cyan !normal-case">Product by Arlo Technologies</span>
                    <span className="badge badge-green !normal-case">Web Application</span>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.2}>
                  <h1 className="text-heading-2 lg:text-heading-1 mt-6 font-semibold tracking-tight">
                    Samvad Messenger
                  </h1>
                </RevealAnimation>

                <RevealAnimation delay={0.25}>
                  <p className="text-heading-6 text-primary-600 dark:text-primary-400 mt-2 font-medium">
                    Bringing People Closer Through Technology.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.3}>
                  <p className="text-tagline-1 text-secondary/80 dark:text-accent/80 mt-4 max-w-[680px] leading-relaxed">
                    <strong>A New Perspective on Digital Communication.</strong> Samvad Messenger is an India-built
                    messaging platform designed to make digital communication more personal, seamless and accessible.
                    Developed by Arlo Technologies, Samvad brings modern messaging, real-time communication and a
                    privacy-conscious approach together in one unified experience.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.35}>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-md btn-primary hover:btn-secondary dark:hover:btn-accent inline-flex items-center gap-2">
                      Explore Samvad Messenger
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="size-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    </a>
                    <Link
                      href="/contact-us"
                      className="btn btn-md border-stroke-3 dark:border-stroke-7 hover:border-primary-500 border">
                      Contact Arlo Technologies
                    </Link>
                  </div>
                </RevealAnimation>
              </div>

              {/* Project Metadata Card */}
              <div className="lg:col-span-4">
                <RevealAnimation delay={0.3}>
                  <div className="bg-background-2 dark:bg-background-7 border-stroke-3 dark:border-stroke-7 space-y-4 rounded-2xl border p-6">
                    <h2 className="text-tagline-2 text-secondary/60 dark:text-accent/60 font-semibold tracking-wider uppercase">
                      Project Information
                    </h2>
                    <dl className="space-y-3 text-sm">
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Product</dt>
                        <dd className="font-semibold">Samvad Messenger</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Developed by</dt>
                        <dd className="font-semibold">Arlo Technologies</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Category</dt>
                        <dd className="font-medium">Communication Technology | Social Networking | Messaging Platform</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Availability</dt>
                        <dd className="font-medium">Web Application</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Live Platform</dt>
                        <dd>
                          <a
                            href={LIVE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 dark:text-primary-400 font-medium break-all underline-offset-2 hover:underline">
                            {LIVE_URL}
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </RevealAnimation>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EditorialArtwork kind="product" slug="samvad-messenger" />

      {/* 01. Overview & 02. Our Vision */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  01. Overview
                </span>
                <h2 className="text-heading-4 mt-2 font-semibold">Communication Without Boundaries.</h2>
                <div className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-4 space-y-4 leading-relaxed">
                  <p>
                    Communication is at the heart of every digital relationship. However, people need more than just a
                    platform to exchange messages. They need an experience that is intuitive, reliable, secure and
                    designed around their everyday interactions.
                  </p>
                  <p>
                    Samvad Messenger was envisioned to address this need—bringing people together through digital
                    messaging and connected communication experiences with simplicity, accessibility and a clean user
                    interface.
                  </p>
                  <p>
                    Developed by Arlo Technologies, Samvad represents our commitment to building meaningful technology
                    products that solve real-world problems and create lasting digital experiences.
                  </p>
                </div>
              </div>
            </RevealAnimation>
          </div>

          <div className="lg:col-span-7">
            <RevealAnimation delay={0.2}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  02. Our Vision
                </span>
                <h2 className="text-heading-4 mt-2 font-semibold">Building the Future of Digital Communication.</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Our vision is to create a communication ecosystem where technology brings people closer without making
                  communication complicated—evolving beyond traditional messaging into one unified platform.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {visionPillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="bg-background-2 dark:bg-background-7 border-stroke-3/80 dark:border-stroke-7 rounded-2xl border p-4">
                      <h3 className="text-base font-semibold">{pillar.title}</h3>
                      <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">{pillar.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* 03. Platform Capabilities */}
      <section className="py-12 lg:py-16">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  03. Platform Capabilities
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">Everything Starts With a Conversation.</h2>
                <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
                  Samvad is designed around the essential elements of modern digital communication.
                </p>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, idx) => (
              <RevealAnimation key={cap.num} delay={0.1 + idx * 0.05}>
                <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[22px] border p-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <span className="text-primary-600 dark:text-primary-400 text-xs font-bold tracking-widest">
                    {cap.num}
                  </span>
                  <h3 className="text-heading-6 mt-2 font-semibold">{cap.title}</h3>
                  <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Privacy & Security, 05. Technology & Engineering, 06. Designed Around People */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 lg:grid-cols-3">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                04. Privacy and Security
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Trust Is the Foundation of Communication.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Our development approach emphasizes responsible data handling, secure authentication, protected
                communication infrastructure and privacy-conscious product design.
              </p>
              <ul className="mt-5 space-y-2.5">
                {securityPriorities.map((item) => (
                  <li key={item} className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex items-start gap-2.5">
                    <span className="bg-primary-600 mt-1.5 size-1.5 shrink-0 rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                05. Technology and Engineering
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Engineered for Modern Communication.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Built using modern application engineering principles, with an emphasis on scalability, maintainability
                and performance.
              </p>
              <ul className="mt-5 space-y-2.5">
                {engineeringDirection.map((item) => (
                  <li key={item} className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex items-start gap-2.5">
                    <span className="bg-primary-600 mt-1.5 size-1.5 shrink-0 rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                06. Designed Around People
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Simple by Design. Powerful in Experience.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Technology should adapt to people, not the other way around. Every interaction is crafted to feel natural
                and accessible.
              </p>
              <ul className="mt-5 space-y-2.5">
                {designPrinciples.map((item) => (
                  <li key={item} className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex items-start gap-2.5">
                    <span className="bg-primary-600 mt-1.5 size-1.5 shrink-0 rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* 07. Developed by Arlo Technologies & 08. What's Next? */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                07. Developed by Arlo Technologies
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Turning Ideas Into Meaningful Technology.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Samvad Messenger is a product of Arlo Technologies, a technology and software solutions company focused on
                engineering innovative digital products and intelligent software experiences. From product strategy and
                interface design to application engineering and infrastructure development, we transform ideas into
                practical digital solutions.
              </p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                08. What&apos;s Next?
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">A Continuously Evolving Communication Platform.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Our long-term direction is to explore richer communication experiences, stronger privacy capabilities,
                improved collaboration and intelligent features that make everyday interactions more useful—growing
                alongside the people who use it.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* 09. Experience Samvad CTA */}
      <section className="pt-8 pb-[100px] lg:pb-[140px]">
        <div className="main-container">
          <RevealAnimation delay={0.15}>
            <div className="from-primary-700 via-primary-600 to-cyan-600 relative overflow-hidden rounded-[28px] bg-linear-to-br p-10 text-center text-white shadow-xl sm:p-14">
              <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold tracking-widest uppercase">
                09. Experience Samvad
              </span>
              <h2 className="text-heading-3 sm:text-heading-2 mt-4 font-semibold text-white">
                Start a Conversation. Discover a Better Way to Connect.
              </h2>
              <p className="mx-auto mt-3 max-w-[600px] text-base text-white/85">
                Discover Samvad Messenger and experience the communication platform developed by Arlo Technologies.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-md inline-flex items-center gap-2 bg-white font-semibold text-slate-900 hover:bg-white/90">
                  Explore Samvad Messenger
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="size-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
                <Link
                  href="/products"
                  className="btn btn-md border border-white/30 bg-white/10 text-white hover:bg-white/20">
                  Browse All Products
                </Link>
              </div>
              <p className="mt-6 text-xs tracking-wide text-white/75">
                Built with purpose. Engineered by Arlo Technologies.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>
      <ProductLegalBar slug="samvad-messenger" name="Samvad Messenger" />
    </div>
  );
};

export default SamvadLanding;
