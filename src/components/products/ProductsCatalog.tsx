'use client';

import EditorialArtwork from '@/components/shared/EditorialArtwork';
import RevealAnimation from '@/components/animation/RevealAnimation';
import Link from 'next/link';
import { ArloAuthLogo, SamparkLogo, SamrakshaLogo, SamvadLogo, SandeshLogo, SanrakshaLogo } from './ProductLogos';

interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  availability: string;
  description: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
  badgeClass: string;
  accentGradient: string;
  Logo: React.FC<{ className?: string }>;
}

const products: ProductItem[] = [
  {
    id: 'arlo-auth',
    name: 'Arlo Auth',
    tagline: 'Authentication simplified. Security amplified.',
    category: 'Authentication as a Service · Identity',
    availability: 'Developer SaaS',
    description:
      'Customer authentication and identity management platform with email OTP verification, TOTP MFA, Google & GitHub OAuth, and Auth Studio.',
    highlights: ['Email OTP & Passwords', 'TOTP MFA (AAL2)', 'Google & GitHub OAuth', 'Arlo Auth Studio'],
    href: '/products/arlo-auth',
    ctaLabel: 'View Arlo Auth',
    badgeClass: 'badge-primary',
    accentGradient: 'from-indigo-600/15 via-emerald-500/10 to-transparent',
    Logo: ArloAuthLogo,
  },
  {
    id: 'samvad-messenger',
    name: 'Samvad Messenger',
    tagline: 'Bringing People Closer Through Technology.',
    category: 'Communication Technology · Messaging Platform',
    availability: 'Web Application',
    description:
      'An India-built, privacy-conscious messaging platform designed to make real-time digital communication personal, seamless, and accessible.',
    highlights: ['Real-Time Messaging', 'Personal & Group Chats', 'Media & File Sharing', 'Privacy-First Design'],
    href: '/products/samvad-messenger',
    ctaLabel: 'View Samvad Messenger',
    badgeClass: 'badge-cyan',
    accentGradient: 'from-blue-600/15 via-cyan-500/10 to-transparent',
    Logo: SamvadLogo,
  },
  {
    id: 'samraksha',
    name: 'Samraksha',
    tagline: 'Your Documents. Your Privacy. Your Control.',
    category: 'Digital Security · Personal Digital Vault',
    availability: 'Web Application',
    description:
      'A secure digital vault designed to help individuals store, organize and manage important documents in one centralized digital space.',
    highlights: ['Secure Document Storage', 'Smart Organization', 'Document Preview & Search', 'Expiry Management'],
    href: '/products/samraksha',
    ctaLabel: 'View Samraksha',
    badgeClass: 'badge-green',
    accentGradient: 'from-emerald-600/15 via-teal-500/10 to-transparent',
    Logo: SamrakshaLogo,
  },
  {
    id: 'sandesh-ai',
    name: 'Sandesh AI',
    tagline: 'Intelligent Communication. Smarter Business Growth.',
    category: 'Artificial Intelligence · Marketing Automation',
    availability: 'AI SaaS Platform',
    description:
      'An AI-powered business communication and marketing automation platform to manage customer interactions, qualify leads, and automate follow-ups.',
    highlights: ['Unified Inbox', 'AI Smart Replies', 'Lead Intelligence', 'Automated Follow-Ups'],
    href: '/products/sandesh-ai',
    ctaLabel: 'View Sandesh AI',
    badgeClass: 'badge-primary',
    accentGradient: 'from-indigo-600/15 via-purple-500/10 to-transparent',
    Logo: SandeshLogo,
  },
  {
    id: 'sampark-ai',
    name: 'Sampark AI',
    tagline: 'Conversations That Drive Business.',
    category: 'Artificial Intelligence · WhatsApp Automation',
    availability: 'WhatsApp Platform',
    description:
      'An AI-powered WhatsApp business automation platform to automate customer support, assist sales, and streamline business workflows.',
    highlights: ['WhatsApp AI Assistant', 'Automated Support', 'Sales Assistance', 'Follow-Up Workflows'],
    href: '/products/sampark-ai',
    ctaLabel: 'View Sampark AI',
    badgeClass: 'badge-green',
    accentGradient: 'from-green-600/15 via-emerald-500/10 to-transparent',
    Logo: SamparkLogo,
  },
  {
    id: 'sanraksha',
    name: 'Sanraksha Vault',
    tagline: 'Your Documents. Your Phone. Nobody Else.',
    category: 'Personal Security · Document Vault',
    availability: 'Android Application',
    description:
      'A private, offline-first document vault with hardware-backed AES-256-GCM encryption, on-device Aadhaar masking, and protected PDF exports.',
    highlights: ['AES-256-GCM Encryption', '100% Offline-First', 'Aadhaar Masking', 'Biometric Lock'],
    href: '/sanraksha',
    ctaLabel: 'View Sanraksha Vault',
    badgeClass: 'badge-green',
    accentGradient: 'from-primary-600/15 via-indigo-500/10 to-transparent',
    Logo: SanrakshaLogo,
  },
];

const ProductsCatalog = () => {
  return (
    <div className="bg-background-3 dark:bg-background-7 min-h-screen">
      {/* Header Section */}
      <section className="relative overflow-hidden pt-[130px] pb-14 lg:pt-[180px] lg:pb-20">
        <div className="main-container">
          <div className="mx-auto max-w-[780px] text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-primary mb-5 inline-block">Arlo Technologies Products</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h1 className="text-heading-2 lg:text-heading-1 font-semibold tracking-tight">
                Purpose-Built Software Products
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-5">
                Explore the software platforms engineered by Arlo Technologies—designed with security, clarity, and everyday utility at the core.
              </p>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* Two Products Per Row Grid */}
      <section className="pb-[100px] lg:pb-[140px]">
        <div className="main-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {products.map((product, index) => {
              const { Logo } = product;
              return (
                <RevealAnimation key={product.id} delay={0.15 + index * 0.1}>
                  <Link
                    href={product.href}
                    className="group bg-background-1 dark:bg-background-6 border-stroke-3 dark:border-stroke-7 hover:border-primary-500/60 dark:hover:border-primary-400/60 relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b ${product.accentGradient} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
                    />

                    <div className="relative z-10">
                      {/* Top row: Logo + Availability badge */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="shrink-0 rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-105">
                            <Logo className="size-14 sm:size-16" />
                          </div>
                          <div>
                            <span className="text-tagline-3 text-secondary/60 dark:text-accent/60 block font-medium">
                              {product.category}
                            </span>
                            <h2 className="text-heading-5 sm:text-heading-4 mt-0.5 font-semibold">{product.name}</h2>
                          </div>
                        </div>
                        <span className={`badge ${product.badgeClass} shrink-0 !normal-case`}>{product.availability}</span>
                      </div>

                      <EditorialArtwork kind="product" slug={product.id} layout="card" />

                      {/* Tagline & Description */}
                      <p className="text-primary-600 dark:text-primary-400 mt-6 text-base font-medium">
                        {product.tagline}
                      </p>
                      <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2.5 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Capability boxes */}
                      <div className="mt-6 grid grid-cols-2 gap-2.5">
                        {product.highlights.map((item) => (
                          <div
                            key={item}
                            className="bg-background-2 dark:bg-background-7/80 border-stroke-3/80 dark:border-stroke-7 rounded-xl border px-3.5 py-2.5 text-xs font-medium text-secondary/85 dark:text-accent/85">
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="border-stroke-3/70 dark:border-stroke-7 relative z-10 mt-8 flex items-center justify-between border-t pt-5">
                      <span className="text-primary-600 dark:text-primary-400 text-sm font-semibold">
                        {product.ctaLabel}
                      </span>
                      <span className="bg-primary-600/10 text-primary-600 dark:bg-primary-400/15 dark:text-primary-400 flex size-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="size-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </RevealAnimation>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsCatalog;
