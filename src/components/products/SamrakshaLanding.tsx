'use client';

import EditorialArtwork from '@/components/shared/EditorialArtwork';
import RevealAnimation from '@/components/animation/RevealAnimation';
import Link from 'next/link';
import { SamrakshaLogo } from './ProductLogos';
import { ProductLegalBar } from './ProductLegalBar';

const visionPrinciples = [
  {
    title: 'Privacy',
    description: 'Respecting the sensitive nature of personal documents.',
  },
  {
    title: 'Security',
    description: 'Prioritizing protection throughout the application architecture.',
  },
  {
    title: 'Accessibility',
    description: 'Making important information easier to access when needed.',
  },
  {
    title: 'Organization',
    description: 'Bringing scattered documents into a structured digital space.',
  },
  {
    title: 'Simplicity',
    description: 'Making document management effortless through intuitive design.',
  },
];

const capabilities = [
  {
    num: '01',
    title: 'Secure Document Storage',
    description:
      'A centralized environment for storing important personal and professional documents with security-focused storage practices.',
  },
  {
    num: '02',
    title: 'Smart Document Organization',
    description:
      'Organize files into meaningful categories, making it easier to manage and locate essential information.',
  },
  {
    num: '03',
    title: 'Document Management',
    description: 'Upload, manage, update and maintain digital documents through a streamlined interface.',
  },
  {
    num: '04',
    title: 'Document Preview',
    description:
      'Access supported document formats through convenient digital previews without unnecessarily navigating through multiple folders.',
  },
  {
    num: '05',
    title: 'Quick Document Search',
    description: 'Find important files through a simplified document discovery experience.',
  },
  {
    num: '06',
    title: 'Personal Digital Vault',
    description:
      'Maintain a dedicated digital space for personal records, certificates, identification documents and other essential files.',
  },
  {
    num: '07',
    title: 'Document Expiry Management',
    description: 'Support better document management through expiry tracking and reminder capabilities where available.',
  },
];

const securityPriorities = [
  'Secure user authentication and account access.',
  'Strong password hashing practices.',
  'Server-side authorization and access controls.',
  'Protected document storage and retrieval.',
  'Secure communication through HTTPS.',
  'Environment-based secret and credential management.',
  'Input validation and protection against common web vulnerabilities.',
  'Database access restrictions and secure query handling.',
  'Secure session and token management.',
  'Backup and recovery considerations.',
];

const engineeringLayers = [
  {
    title: 'Application Layer',
    items: [
      'Modern web application architecture.',
      'Responsive and intuitive user interfaces.',
      'Structured application components.',
      'Efficient document management workflows.',
    ],
  },
  {
    title: 'Backend Infrastructure',
    items: [
      'Server-side application logic.',
      'Secure API architecture.',
      'Authentication and authorization mechanisms.',
      'Controlled document upload and retrieval.',
    ],
  },
  {
    title: 'Data Management',
    items: [
      'Structured relational database architecture.',
      'Dedicated application database.',
      'Secure database connections.',
      'Data validation and integrity controls.',
    ],
  },
  {
    title: 'Infrastructure and Security',
    items: [
      'Environment-based configuration.',
      'Secure storage architecture.',
      'Access-controlled backend services.',
      'Performance and scalability considerations.',
    ],
  },
];

const designPrinciples = [
  'Minimal and modern interface design.',
  'Soft, balanced visual language.',
  'Clear document categorization.',
  'Intuitive navigation.',
  'Easy-to-understand interactions.',
  'Responsive layouts across devices.',
  'Consistent visual hierarchy.',
  'Accessibility-focused design decisions.',
];

const audiences = [
  {
    title: 'Students',
    description: 'Keep educational certificates, academic records and important documents organized.',
  },
  {
    title: 'Working Professionals',
    description: 'Maintain access to professional records, employment documents and essential personal information.',
  },
  {
    title: 'Individuals and Families',
    description: 'Create a centralized digital space for managing important personal and family documents.',
  },
  {
    title: 'Entrepreneurs and Business Owners',
    description: 'Organize relevant business records and essential digital files.',
  },
  {
    title: 'Everyday Digital Users',
    description: 'Simplify document storage and reduce dependence on scattered files and folders.',
  },
];

const roadmapItems = [
  'Intelligent document classification.',
  'AI-assisted document extraction and search.',
  'Advanced document organization.',
  'Improved backup and recovery mechanisms.',
  'Enhanced privacy and access controls.',
  'Document expiry notifications.',
  'Multi-device accessibility.',
  'Additional security and account protection features.',
];

const SamrakshaLanding = () => {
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
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-teal-500/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <RevealAnimation delay={0.1}>
                  <div className="flex flex-wrap items-center gap-3">
                    <SamrakshaLogo className="size-14 rounded-2xl shadow-md" />
                    <span className="badge badge-green !normal-case">Product by Arlo Technologies</span>
                    <span className="badge badge-cyan !normal-case">Web Application</span>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.2}>
                  <h1 className="text-heading-2 lg:text-heading-1 mt-6 font-semibold tracking-tight">Samraksha</h1>
                </RevealAnimation>

                <RevealAnimation delay={0.25}>
                  <p className="text-heading-6 text-primary-600 dark:text-primary-400 mt-2 font-medium">
                    Your Documents. Your Privacy. Your Control.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.3}>
                  <p className="text-tagline-1 text-secondary/80 dark:text-accent/80 mt-4 max-w-[680px] leading-relaxed">
                    <strong>A Smarter Way to Secure What Matters.</strong> Samraksha is a secure digital vault designed
                    to help individuals store, organize and manage their important documents in one centralized digital
                    space. From personal identification documents and educational certificates to professional records
                    and important files, Samraksha makes managing essential information easier, more accessible and more
                    secure.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.35}>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href="/contact-us"
                      className="btn btn-md btn-primary hover:btn-secondary dark:hover:btn-accent inline-flex items-center gap-2">
                      Explore Samraksha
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
                        <dd className="font-semibold">Samraksha</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Product Developer</dt>
                        <dd className="font-semibold">Arlo Technologies</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Industry</dt>
                        <dd className="font-medium">Technology / Digital Security</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Category</dt>
                        <dd className="font-medium">Digital Security | Document Management | Secure Storage</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Product Type</dt>
                        <dd className="font-medium">Personal Digital Vault</dd>
                      </div>
                      <div>
                        <dt className="text-secondary/60 dark:text-accent/60">Platform</dt>
                        <dd className="font-medium">Web Application</dd>
                      </div>
                    </dl>
                  </div>
                </RevealAnimation>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EditorialArtwork kind="product" slug="samraksha" />

      {/* 01. Overview & 02. Our Vision */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1}>
              <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  01. Overview
                </span>
                <h2 className="text-heading-4 mt-2 font-semibold">Everything Important. One Secure Place.</h2>
                <div className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-4 space-y-4 leading-relaxed">
                  <p>
                    Important documents are part of everyday life. Identification records, educational certificates,
                    financial documents and professional files are frequently needed, yet managing them across different
                    devices, folders and storage platforms can become complicated.
                  </p>
                  <p>
                    Samraksha was envisioned to simplify this experience—providing a centralized digital environment
                    where users can organize and manage their essential documents without scattered files and
                    unstructured storage.
                  </p>
                  <p>
                    Developed by Arlo Technologies, Samraksha reflects our commitment to building practical technology
                    solutions that address everyday challenges.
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
                <h2 className="text-heading-4 mt-2 font-semibold">Making Digital Document Management Simpler and Safer.</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Our vision is to create a trusted digital environment where people can manage their important
                  documents with confidence and convenience—built around five fundamental principles.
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
                <h2 className="text-heading-3 mt-2 font-semibold">Your Digital Documents, Organized Around You.</h2>
                <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
                  Samraksha is designed to bring essential document management capabilities into one unified platform.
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

      {/* 04. Security & Privacy and 06. User Experience & Interface */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                04. Security and Privacy
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Security Is Not an Add-On. It Is the Foundation.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Samraksha follows a security-conscious development approach focused on protecting user accounts,
                controlling document access and maintaining responsible data management practices.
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
                06. User Experience and Interface
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Minimal by Design. Meaningful in Function.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Samraksha is designed around a clean, accessible and distraction-free experience so document management
                feels natural and comfortable.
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

      {/* 05. Technology and Engineering */}
      <section className="py-12 lg:py-16">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  05. Technology and Engineering
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">Engineered for Reliability. Designed for Growth.</h2>
                <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
                  Combining application development, database management and security-conscious infrastructure.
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

      {/* 07. Who Is Samraksha For? */}
      <section className="py-12 lg:py-16">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                  07. Who Is Samraksha For?
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">
                  Designed for Everyone Who Values Their Documents.
                </h2>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((item, idx) => (
              <RevealAnimation key={item.title} delay={0.1 + idx * 0.05}>
                <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[22px] border p-6">
                  <h3 className="text-heading-6 font-semibold">{item.title}</h3>
                  <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2">{item.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 08. Developed by Arlo Technologies & 09. What's Next? */}
      <section className="py-12 lg:py-16">
        <div className="main-container grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealAnimation delay={0.1}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                08. Developed by Arlo Technologies
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Engineering Technology That Protects What Matters.</h2>
              <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                Samraksha is a product of Arlo Technologies, a technology and software solutions company focused on
                developing innovative digital products and intelligent software experiences. From product architecture
                and interface design to backend development and infrastructure, we approach every product with a
                commitment to thoughtful engineering.
              </p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <div className="bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 h-full rounded-[24px] border p-8">
              <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold tracking-widest uppercase">
                09. What&apos;s Next?
              </span>
              <h2 className="text-heading-5 mt-2 font-semibold">Evolving Towards a Smarter Digital Vault.</h2>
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
        </div>
      </section>

      {/* 10. Experience Samraksha CTA */}
      <section className="pt-8 pb-[100px] lg:pb-[140px]">
        <div className="main-container">
          <RevealAnimation delay={0.15}>
            <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-emerald-700 via-teal-600 to-cyan-700 p-10 text-center text-white shadow-xl sm:p-14">
              <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold tracking-widest uppercase">
                10. Experience Samraksha
              </span>
              <h2 className="text-heading-3 sm:text-heading-2 mt-4 font-semibold text-white">
                Protect What Matters. Organize What Is Important.
              </h2>
              <p className="mx-auto mt-3 max-w-[620px] text-base text-white/85">
                Discover Samraksha, a secure digital vault experience developed by Arlo Technologies to simplify the way
                people organize and manage their essential information.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact-us"
                  className="btn btn-md inline-flex items-center gap-2 bg-white font-semibold text-slate-900 hover:bg-white/90">
                  Explore Samraksha
                </Link>
                <Link
                  href="/products"
                  className="btn btn-md border border-white/30 bg-white/10 text-white hover:bg-white/20">
                  Browse All Products
                </Link>
              </div>
              <p className="mt-6 text-xs tracking-wide text-white/75">
                Built with purpose. Secured by design. Engineered by Arlo Technologies.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>
      <ProductLegalBar slug="samraksha" name="Samraksha" />
    </div>
  );
};

export default SamrakshaLanding;
