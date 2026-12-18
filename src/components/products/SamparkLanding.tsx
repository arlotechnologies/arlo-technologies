'use client';

import EditorialArtwork from '@/components/shared/EditorialArtwork';
import RevealAnimation from '@/components/animation/RevealAnimation';
import Link from 'next/link';
import { SamparkLogo } from './ProductLogos';
import { ProductLegalBar } from './ProductLegalBar';

const visionPrinciples = [
  {
    title: 'Intelligence',
    description: 'Make business conversations more contextual and meaningful through AI.',
  },
  {
    title: 'Automation',
    description: 'Reduce repetitive communication and operational tasks.',
  },
  {
    title: 'Accessibility',
    description: 'Bring intelligent business capabilities into familiar messaging experiences.',
  },
  {
    title: 'Efficiency',
    description: 'Help businesses respond faster and manage customer interactions effectively.',
  },
  {
    title: 'Growth',
    description: 'Turn customer conversations into meaningful business opportunities.',
  },
];

const capabilities = [
  {
    num: '01',
    title: 'AI-Powered WhatsApp Assistant',
    description: 'Enable intelligent customer conversations through AI-assisted responses and automated communication workflows.',
  },
  {
    num: '02',
    title: 'Automated Customer Support',
    description:
      'Support customer inquiries through conversational automation, helping businesses handle frequently asked questions and routine interactions.',
  },
  {
    num: '03',
    title: 'Intelligent Sales Assistance',
    description:
      'Support sales communication by helping businesses respond to product inquiries, guide potential customers and manage sales-related conversations.',
  },
  {
    num: '04',
    title: 'Smart Message Responses',
    description: 'Generate contextual responses based on customer messages and available business information.',
  },
  {
    num: '05',
    title: 'Customer Interaction Management',
    description: 'Organize customer conversations and support more structured communication workflows.',
  },
  {
    num: '06',
    title: 'Invoice and Business Workflows',
    description: 'Support invoice-related communication and other business processes through suitable automated workflows.',
  },
  {
    num: '07',
    title: 'Automated Follow-Ups',
    description:
      'Help businesses maintain consistent communication with customers through scheduled or event-triggered follow-up workflows where supported.',
  },
  {
    num: '08',
    title: 'Business Workflow Automation',
    description: 'Reduce repetitive activities by connecting customer interactions with predefined business processes.',
  },
];

const conversationalAiFocus = [
  'Natural language understanding.',
  'Context-aware response generation.',
  'Business-specific AI knowledge.',
  'Customer intent recognition.',
  'Intelligent conversation handling.',
  'Automated inquiry classification.',
  'AI-assisted sales communication.',
  'Workflow recommendations.',
  'Multi-language communication capabilities.',
];

const whatsappAutomationFeatures = [
  {
    title: 'Customer Inquiry Automation',
    description: 'Support routine customer questions through intelligent responses and predefined workflows.',
  },
  {
    title: 'Lead Engagement',
    description: 'Help businesses respond to potential customers and organize incoming business inquiries.',
  },
  {
    title: 'Sales Communication',
    description: 'Support product information, pricing inquiries and customer engagement workflows.',
  },
  {
    title: 'Customer Notifications',
    description: 'Support automated business notifications and transactional communication through approved messaging channels.',
  },
  {
    title: 'Follow-Up Workflows',
    description: 'Create structured customer follow-up processes to improve communication consistency.',
  },
  {
    title: 'Business Process Integration',
    description: 'Connect messaging interactions with relevant business systems and workflows.',
  },
];

const businessApplications = [
  {
    title: 'Retail and E-commerce',
    description: 'Automate product inquiries, order-related communication and customer support workflows.',
  },
  {
    title: 'Restaurants and Hospitality',
    description: 'Support reservations, customer questions and service-related communication.',
  },
  {
    title: 'Education and Training',
    description: 'Assist with admissions inquiries, course information and student communication.',
  },
  {
    title: 'Healthcare Administration',
    description:
      'Support appointment-related communication and administrative inquiries while respecting applicable privacy requirements.',
  },
  {
    title: 'Real Estate',
    description: 'Help manage property inquiries, customer engagement and follow-up communication.',
  },
  {
    title: 'Service-Based Businesses',
    description: 'Automate service inquiries, appointment workflows and customer notifications.',
  },
  {
    title: 'B2B Organizations',
    description: 'Simplify business inquiries, customer communication and sales engagement.',
  },
];

const securityPriorities = [
  'Secure account authentication.',
  'Protected API integrations.',
  'Access-controlled business accounts.',
  'Secure handling of communication credentials.',
  'Environment-based secret management.',
  'Input validation and request protection.',
  'Responsible customer data handling.',
  'Controlled access to business information.',
  'Secure communication through supported infrastructure.',
];

const engineeringLayers = [
  {
    title: 'Application Architecture',
    items: [
      'Modern web application architecture.',
      'Responsive business dashboards.',
      'Modular application components.',
      'Efficient conversation management interfaces.',
    ],
  },
  {
    title: 'AI Infrastructure',
    items: [
      'Large language model integration.',
      'Conversational AI workflows.',
      'Context-aware response generation.',
      'Intelligent automation orchestration.',
    ],
  },
  {
    title: 'Communication Infrastructure',
    items: [
      'WhatsApp Business Platform integration.',
      'Webhook-driven communication workflows.',
      'Message processing and delivery management.',
      'API-based business integrations.',
    ],
  },
  {
    title: 'Backend & Scalability',
    items: [
      'Structured backend services & database-driven architecture.',
      'Customer and conversation management.',
      'Modular service architecture & environment-based config.',
      'Performance optimization & error management.',
    ],
  },
];

const designPrinciples = [
  'Clean and minimal dashboard interfaces.',
  'Intuitive conversation management.',
  'Organized customer information.',
  'Clear automation workflows.',
  'Consistent visual hierarchy.',
  'Responsive layouts.',
  'Accessible interactions.',
  'Productivity-focused experiences.',
];

const roadmapItems = [
  'Advanced conversational AI agents.',
  'AI-powered voice assistants.',
  'Intelligent sales automation.',
  'Automated appointment management.',
  'Advanced customer relationship management.',
  'Multi-language AI communication.',
  'Business-specific knowledge assistants.',
  'Invoice and payment workflow automation.',
  'Advanced analytics and customer insights.',
  'Integration with additional business platforms.',
  'Multi-channel communication capabilities.',
];

const SamparkLanding = () => {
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
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-green-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <RevealAnimation delay={0.1}>
                  <div className="flex flex-wrap items-center gap-3">
                    <SamparkLogo className="size-14 rounded-2xl shadow-md" />
                    <span className="badge badge-green !normal-case">Product by Arlo Technologies</span>
                    <span className="badge badge-cyan !normal-case">Primary Channel: WhatsApp</span>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.2}>
                  <h1 className="text-heading-2 lg:text-heading-1 mt-6 font-semibold tracking-tight">Sampark AI</h1>
                </RevealAnimation>

                <RevealAnimation delay={0.25}>
                  <p className="text-heading-6 text-primary-600 dark:text-primary-400 mt-2 font-medium">
                    Conversations That Drive Business.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.3}>
                  <p className="text-tagline-1 text-secondary/80 dark:text-accent/80 mt-4 max-w-[680px] leading-relaxed">
                    <strong>Your Intelligent WhatsApp Business Assistant.</strong> Sampark AI is an AI-powered WhatsApp
                    business automation platform designed to help businesses streamline customer communication, automate
                    conversations and simplify everyday business operations—transforming WhatsApp into a powerful
                    business communication channel.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.35}>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href="/contact-us"
                      className="btn btn-md btn-primary hover:btn-secondary dark:hover:btn-accent inline-flex items-center gap-2">
                      Explore Sampark AI
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="size-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                    <Link
                      href="/products"
                      className="btn btn-md border-stroke-3 dark:border-stroke-7 hover:border-primary-500 border">
                      Browse All Products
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
                        <dt className="text-secondary/60 dark:text-accent/60">Product Name</dt>
                        <dd className="font-semibold">Sampark AI</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Product Developer</dt>
                        <dd className="font-semibold">Arlo Technologies</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Industry</dt>
                        <dd className="font-medium">Artificial Intelligence / Business Automation</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Category</dt>
                        <dd className="font-medium">
                          Artificial Intelligence | WhatsApp Automation | Business Communication
                        </dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Product Type</dt>
                        <dd className="font-medium">AI-Powered Business Automation Platform</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Primary Integration</dt>
                        <dd className="font-medium">WhatsApp Business Platform</dd>
                      </div>
                    </dl>
                  </div>
                </RevealAnimation>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EditorialArtwork kind="product" slug="sampark-ai" />

      {/* 01. Overview & 02. Our Vision */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  01. Overview
                </span>
                <h2 className="text-heading-4 mt-2 font-semibold">Turn Conversations Into Business Opportunities.</h2>
                <div className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-4 space-y-4 leading-relaxed">
                  <p>
                    For modern businesses, customer communication is more than just responding to messages. It involves
                    understanding customer needs, answering inquiries, managing sales opportunities and maintaining
                    meaningful relationships.
                  </p>
                  <p>
                    WhatsApp has become an important communication channel for businesses, but handling large volumes of
                    conversations manually can consume valuable time and resources. Sampark AI brings intelligent
                    automation and AI-powered communication into the WhatsApp business environment.
                  </p>
                  <p>
                    Developed by Arlo Technologies, Sampark AI represents our vision of making business automation more
                    accessible through artificial intelligence.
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
                <h2 className="text-heading-4 mt-2 font-semibold">Making Every Business Conversation Smarter.</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Our vision is to transform traditional business messaging into an intelligent communication and
                  automation ecosystem—combining conversational AI, automated workflows and business-oriented tools.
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
                <h2 className="text-heading-3 mt-2 font-semibold">
                  Everything Your Business Needs to Communicate Smarter.
                </h2>
                <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
                  Sampark AI is designed to bring intelligent WhatsApp business capabilities into one unified platform.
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

      {/* 04. Conversational AI & 05. WhatsApp Business Automation */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  04. Conversational AI and Intelligence
                </span>
                <h2 className="text-heading-5 mt-2 font-semibold">More Than Automated Replies. Smarter Conversations.</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  By integrating conversational AI into WhatsApp workflows, Sampark AI makes customer interactions more
                  natural, contextual and useful.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {conversationalAiFocus.map((item) => (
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
                  05. WhatsApp Business Automation
                </span>
                <h2 className="text-heading-5 mt-2 font-semibold">
                  Your Business. Your Conversations. Intelligent Automation.
                </h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Move from manually managing every conversation towards structured and automated customer engagement.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {whatsappAutomationFeatures.map((feat) => (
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

      {/* 06. Business Applications */}
      <section className="py-12 lg:py-16">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  06. Business Applications
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">
                  Built for Businesses That Depend on Customer Communication.
                </h2>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businessApplications.map((app, idx) => (
              <RevealAnimation key={app.title} delay={0.1 + idx * 0.04}>
                <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[22px] border p-6">
                  <h3 className="text-heading-6 font-semibold">{app.title}</h3>
                  <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2">{app.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 07. Security and Privacy & 09. Designed for Business Productivity */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                07. Security and Privacy
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Intelligent Automation. Responsible Communication.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                WhatsApp integrations follow applicable Meta and WhatsApp Business Platform policies, including consent,
                approved templates and messaging requirements.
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
                09. Designed for Business Productivity
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Simple Experiences. Powerful Automation.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Business automation should simplify operations rather than introduce additional complexity—providing a
                streamlined environment for communication and workflows.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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

      {/* 08. Technology and Engineering */}
      <section className="py-12 lg:py-16">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  08. Technology and Engineering
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">Modern AI Engineering for Business Communication.</h2>
                <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
                  Designed to support conversational intelligence, business automation and scalable application services.
                </p>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {engineeringLayers.map((layer, idx) => (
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

      {/* 10. What's Next? & 11. Developed by Arlo Technologies */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                10. What&apos;s Next?
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">
                Building the Future of AI-Powered Business Communication.
              </h2>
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
              <h2 className="text-heading-5 mt-2 font-semibold">
                Turning Business Communication Into Intelligent Technology.
              </h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Sampark AI is a product of Arlo Technologies, a technology and software solutions company focused on
                engineering innovative digital products and intelligent software experiences. We combine modern software
                engineering, artificial intelligence and product innovation to make advanced AI practical for
                businesses.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* 12. Experience Sampark AI CTA */}
      <section className="pt-8 pb-[100px] lg:pb-[140px]">
        <div className="main-container">
          <RevealAnimation delay={0.15}>
            <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-green-700 via-emerald-600 to-teal-600 p-10 text-center text-white shadow-xl sm:p-14">
              <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold tracking-widest uppercase">
                12. Experience Sampark AI
              </span>
              <h2 className="text-heading-3 sm:text-heading-2 mt-4 font-semibold text-white">
                Let AI Handle the Conversations. Let Your Business Focus on Growth.
              </h2>
              <p className="mx-auto mt-3 max-w-[620px] text-base text-white/85">
                Discover Sampark AI, an AI-powered WhatsApp business automation platform developed by Arlo Technologies.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact-us"
                  className="btn btn-md inline-flex items-center gap-2 bg-white font-semibold text-slate-900 hover:bg-white/90">
                  Explore Sampark AI
                </Link>
                <Link
                  href="/products"
                  className="btn btn-md border border-white/30 bg-white/10 text-white hover:bg-white/20">
                  Browse All Products
                </Link>
              </div>
              <p className="mt-6 text-xs tracking-wide text-white/75">
                Conversations That Connect. Automation That Works. Developed by Arlo Technologies.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>
      <ProductLegalBar slug="sampark-ai" name="Sampark AI" />
    </div>
  );
};

export default SamparkLanding;
