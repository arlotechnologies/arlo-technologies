'use client';

import EditorialArtwork from '@/components/shared/EditorialArtwork';
import RevealAnimation from '@/components/animation/RevealAnimation';
import Link from 'next/link';
import { SandeshLogo } from './ProductLogos';
import { ProductLegalBar } from './ProductLegalBar';

const LIVE_URL = 'https://www.sandeshai.online/';
const GITHUB_URL = 'https://github.com/munjam-dev/Sandesh-Ai';

const visionPrinciples = [
  {
    title: 'Intelligence',
    description: 'Use AI to make communication more contextual and useful.',
  },
  {
    title: 'Automation',
    description: 'Reduce repetitive tasks through intelligent workflows.',
  },
  {
    title: 'Connectivity',
    description: 'Bring business conversations into a unified experience.',
  },
  {
    title: 'Efficiency',
    description: 'Help teams manage customer interactions with less manual effort.',
  },
  {
    title: 'Growth',
    description: 'Turn customer engagement into meaningful business opportunities.',
  },
];

const capabilities = [
  {
    num: '01',
    title: 'Unified Communication Inbox',
    description:
      'Manage customer conversations across supported communication channels through a centralized interface, reducing the need to switch between multiple applications.',
  },
  {
    num: '02',
    title: 'AI-Powered Smart Replies',
    description:
      'Generate intelligent, context-aware response suggestions to help businesses communicate faster and maintain consistent customer engagement.',
  },
  {
    num: '03',
    title: 'Intelligent Lead Management',
    description:
      'Organize and manage potential customers through structured lead categories, including Hot, Warm and Cold classifications.',
  },
  {
    num: '04',
    title: 'Automated Follow-Ups',
    description:
      'Create structured follow-up workflows to help businesses maintain communication with potential customers and reduce missed opportunities.',
  },
  {
    num: '05',
    title: 'AI-Powered Customer Insights',
    description:
      'Use intelligent analysis to better understand customer conversations, engagement patterns and potential business opportunities.',
  },
  {
    num: '06',
    title: 'Marketing and Outreach Automation',
    description:
      'Support business outreach activities through streamlined communication workflows and automation capabilities.',
  },
  {
    num: '07',
    title: 'Business Analytics Dashboard',
    description:
      'Access organized business information and communication insights through a centralized dashboard.',
  },
  {
    num: '08',
    title: 'AI-Assisted Communication',
    description:
      'Use artificial intelligence to support everyday customer interactions, improve response workflows and reduce repetitive communication tasks.',
  },
];

const aiDirection = [
  'Context-aware response generation.',
  'Intelligent lead prioritization.',
  'Conversation summarization.',
  'Customer intent understanding.',
  'Automated follow-up suggestions.',
  'AI-assisted content generation.',
  'Workflow automation.',
  'Communication insights and recommendations.',
];

const leadFeatures = [
  {
    title: 'Lead Classification',
    description:
      'Organize leads into Hot, Warm and Cold categories based on available engagement signals and qualification criteria.',
  },
  {
    title: 'Lead Tracking',
    description: 'Maintain structured records of customer interactions and potential business opportunities.',
  },
  {
    title: 'Follow-Up Management',
    description: 'Create reminders and automated workflows to support consistent customer engagement.',
  },
  {
    title: 'Conversation History',
    description: 'Maintain accessible interaction histories to help businesses understand previous conversations.',
  },
  {
    title: 'Opportunity Management',
    description: 'Provide a clearer view of potential customers and their engagement journeys.',
  },
];

const securityPriorities = [
  'Secure user authentication.',
  'Role-based access management where supported.',
  'Protected API communication.',
  'Environment-based secret management.',
  'Database access controls.',
  'Input validation and request protection.',
  'Responsible customer data handling.',
  'Secure infrastructure configuration.',
];

const engineeringStack = [
  {
    title: 'Frontend Engineering',
    items: [
      'Next.js application architecture.',
      'Responsive and modern dashboard experiences.',
      'Modular and maintainable UI components.',
      'Efficient client-side interactions.',
    ],
  },
  {
    title: 'Backend Engineering',
    items: [
      'FastAPI-based backend architecture.',
      'Structured API services.',
      'Business workflow management.',
      'AI integration and orchestration.',
    ],
  },
  {
    title: 'Data Infrastructure',
    items: [
      'PostgreSQL relational database.',
      'Structured data management.',
      'Customer and lead information management.',
      'Database-driven application services.',
    ],
  },
  {
    title: 'AI & Deployment',
    items: [
      'Large language model & Groq-powered inference integration.',
      'AI-assisted content and communication workflows.',
      'Docker-based development and deployment direction.',
      'Environment-based scalable service architecture.',
    ],
  },
];

const targetTeams = [
  {
    title: 'Startups',
    description: 'Simplify customer communication and organize early-stage business leads.',
  },
  {
    title: 'Small and Medium Businesses',
    description: 'Manage customer inquiries, automate follow-ups and improve operational efficiency.',
  },
  {
    title: 'Marketing Teams',
    description: 'Streamline outreach activities, communication workflows and customer engagement.',
  },
  {
    title: 'Sales Teams',
    description: 'Organize leads, prioritize opportunities and maintain consistent follow-up processes.',
  },
  {
    title: 'Agencies',
    description: 'Manage customer communication and support multiple business engagement workflows.',
  },
  {
    title: 'Growing Enterprises',
    description: 'Explore intelligent automation to support increasingly complex communication operations.',
  },
];

const designPriorities = [
  'Premium and modern dashboard design.',
  'Clean visual hierarchy.',
  'Intuitive navigation.',
  'Organized communication interfaces.',
  'Clear lead management workflows.',
  'Responsive application experiences.',
  'Consistent interaction patterns.',
  'Productivity-focused layouts.',
];

const roadmapItems = [
  'More advanced AI sales agents.',
  'AI-powered voice communication.',
  'Intelligent customer support automation.',
  'Advanced lead scoring and prediction.',
  'Multi-channel marketing automation.',
  'Deeper CRM capabilities.',
  'Advanced business analytics.',
  'AI-powered campaign management.',
  'Automated business workflows.',
  'More intelligent customer engagement systems.',
];

const SandeshLanding = () => {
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
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <RevealAnimation delay={0.1}>
                  <div className="flex flex-wrap items-center gap-3">
                    <SandeshLogo className="size-14 rounded-2xl shadow-md" />
                    <span className="badge badge-primary !normal-case">Product by Arlo Technologies</span>
                    <span className="badge badge-cyan !normal-case">AI-Powered SaaS Platform</span>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.2}>
                  <h1 className="text-heading-2 lg:text-heading-1 mt-6 font-semibold tracking-tight">Sandesh AI</h1>
                </RevealAnimation>

                <RevealAnimation delay={0.25}>
                  <p className="text-heading-6 text-primary-600 dark:text-primary-400 mt-2 font-medium">
                    Intelligent Communication. Smarter Business Growth.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.3}>
                  <p className="text-tagline-1 text-secondary/80 dark:text-accent/80 mt-4 max-w-[680px] leading-relaxed">
                    <strong>Transform Conversations Into Opportunities.</strong> Sandesh AI is an AI-powered business
                    communication and marketing automation platform designed to help businesses manage customer
                    interactions, streamline outreach, automate repetitive workflows and build stronger customer
                    relationships.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.35}>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-md btn-primary hover:btn-secondary dark:hover:btn-accent inline-flex items-center gap-2">
                      Explore Sandesh AI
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
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-md border-stroke-3 dark:border-stroke-7 hover:border-primary-500 border">
                      View on GitHub
                    </a>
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
                        <dt className="text-secondary/60 dark:text-accent/60">Product Name</dt>
                        <dd className="font-semibold">Sandesh AI</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Developed by</dt>
                        <dd className="font-semibold">Arlo Technologies</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Industry</dt>
                        <dd className="font-medium">Artificial Intelligence / SaaS</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Category</dt>
                        <dd className="font-medium">
                          Artificial Intelligence | Marketing Automation | Business Communication
                        </dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Website</dt>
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
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">GitHub</dt>
                        <dd>
                          <a
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 dark:text-primary-400 font-medium break-all underline-offset-2 hover:underline">
                            github.com/munjam-dev/Sandesh-Ai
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

      <EditorialArtwork kind="product" slug="sandesh-ai" />

      {/* 01. Overview & 02. Our Vision */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  01. Overview
                </span>
                <h2 className="text-heading-4 mt-2 font-semibold">One Platform. Smarter Business Communication.</h2>
                <div className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-4 space-y-4 leading-relaxed">
                  <p>
                    Modern businesses communicate with customers across multiple channels. Managing conversations,
                    tracking leads, responding to inquiries and maintaining consistent follow-ups can become
                    increasingly complicated.
                  </p>
                  <p>
                    Sandesh AI brings business communication and intelligent automation into one centralized environment,
                    combining AI-assisted communication, lead management and automation capabilities to reduce manual work
                    and make everyday business operations more efficient.
                  </p>
                  <p>
                    Developed by Arlo Technologies, Sandesh AI represents our vision of making artificial intelligence
                    practical, accessible and valuable for businesses of different sizes.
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
                <h2 className="text-heading-4 mt-2 font-semibold">Making Every Business Interaction More Intelligent.</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Business communication should be more than exchanging messages—it should create opportunities, improve
                  relationships and contribute to measurable business growth.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {visionPrinciples.map((pillar) => (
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
                <h2 className="text-heading-3 mt-2 font-semibold">Everything Your Business Communication Needs.</h2>
                <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
                  Sandesh AI is designed to bring multiple business communication and marketing capabilities together.
                </p>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap, idx) => (
              <RevealAnimation key={cap.num} delay={0.1 + idx * 0.04}>
                <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[22px] border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <span className="text-primary-600 dark:text-primary-400 text-xs font-bold tracking-widest">
                    {cap.num}
                  </span>
                  <h3 className="text-base mt-2 font-semibold">{cap.title}</h3>
                  <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 04. AI & Intelligent Automation + 05. Lead Intelligence */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  04. AI and Intelligent Automation
                </span>
                <h2 className="text-heading-5 mt-2 font-semibold">Less Manual Work. More Intelligent Operations.</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Instead of treating AI as an isolated feature, Sandesh integrates intelligence into everyday business
                  communication and operational workflows.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {aiDirection.map((item) => (
                    <li
                      key={item}
                      className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex items-start gap-2.5">
                      <span className="bg-primary-600 mt-1.5 size-1.5 shrink-0 rounded-full" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealAnimation>
          </div>

          <div className="lg:col-span-7">
            <RevealAnimation delay={0.2}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  05. Lead Intelligence and Customer Management
                </span>
                <h2 className="text-heading-5 mt-2 font-semibold">Understand Your Leads. Build Better Relationships.</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Organize potential customers, track opportunities and maintain consistent engagement through
                  intelligent lead management.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {leadFeatures.map((feat) => (
                    <div
                      key={feat.title}
                      className="bg-background-2 dark:bg-background-7 border-stroke-3/80 dark:border-stroke-7 rounded-2xl border p-4">
                      <h3 className="text-base font-semibold">{feat.title}</h3>
                      <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">{feat.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* 06. Security and Data Protection & 09. User Experience */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                06. Security and Data Protection
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Intelligent Technology. Responsible Data Management.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Intelligent business software must be developed with privacy, reliability and responsible data
                management in mind.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                09. User Experience and Interface
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Powerful Capabilities. Effortless Experiences.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Powerful AI software should feel approachable, not complicated—allowing teams to manage conversations,
                review leads and access insights without friction.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {designPriorities.map((item) => (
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

      {/* 07. Technology and Engineering */}
      <section className="py-12 lg:py-16">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  07. Technology and Engineering
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">Built With Modern Software Engineering.</h2>
                <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
                  A modern application architecture designed to support AI-powered workflows, real-time communication and
                  scalable business operations.
                </p>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {engineeringStack.map((layer, idx) => (
              <RevealAnimation key={layer.title} delay={0.1 + idx * 0.05}>
                <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[22px] border p-6">
                  <h3 className="text-base font-semibold">{layer.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="text-tagline-2 text-secondary/75 dark:text-accent/75 flex items-start gap-2">
                        <span className="bg-primary-600 mt-1.5 size-1.5 shrink-0 rounded-full" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 08. Designed for Modern Businesses */}
      <section className="py-12 lg:py-16">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  08. Designed for Modern Businesses
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">Built for Teams That Want to Grow.</h2>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {targetTeams.map((team, idx) => (
              <RevealAnimation key={team.title} delay={0.1 + idx * 0.05}>
                <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[22px] border p-6">
                  <h3 className="text-heading-6 font-semibold">{team.title}</h3>
                  <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2">{team.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 10. What's Next? & 11. Developed by Arlo Technologies */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                10. What&apos;s Next?
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Building the Future of Intelligent Business Operations.</h2>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {roadmapItems.map((item) => (
                  <li key={item} className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex items-start gap-2">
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
                11. Developed by Arlo Technologies
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Engineering Intelligence Into Everyday Business.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Sandesh AI is a product of Arlo Technologies, a technology and software solutions company focused on
                building innovative digital products, intelligent applications and scalable software systems. We combine
                product thinking, modern engineering and emerging technologies to bring artificial intelligence into
                real-world business operations.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* 12. Experience Sandesh AI CTA */}
      <section className="pt-8 pb-[100px] lg:pb-[140px]">
        <div className="main-container">
          <RevealAnimation delay={0.15}>
            <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-indigo-700 via-violet-600 to-purple-600 p-10 text-center text-white shadow-xl sm:p-14">
              <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold tracking-widest uppercase">
                12. Experience Sandesh AI
              </span>
              <h2 className="text-heading-3 sm:text-heading-2 mt-4 font-semibold text-white">
                Work Smarter. Communicate Better. Grow Faster.
              </h2>
              <p className="mx-auto mt-3 max-w-[620px] text-base text-white/85">
                Discover Sandesh AI, an intelligent business communication and marketing automation platform developed by
                Arlo Technologies.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-md inline-flex items-center gap-2 bg-white font-semibold text-slate-900 hover:bg-white/90">
                  Explore Sandesh AI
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
                Powered by Intelligence. Engineered for Growth. Developed by Arlo Technologies.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>
      <ProductLegalBar slug="sandesh-ai" name="Sandesh AI" />
    </div>
  );
};

export default SandeshLanding;
