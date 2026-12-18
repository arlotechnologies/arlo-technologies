import { FC, ReactNode } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

interface BenefitItem {
  id: number;
  title: string;
  description: string;
  icon: (props: { className?: string }) => ReactNode;
}

const benefits: BenefitItem[] = [
  {
    id: 1,
    title: 'Role and deadline',
    description: 'Read the responsibilities and check when applications close.',
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Your background',
    description: 'Describe what you have studied or learned independently.',
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Experience level',
    description: 'Choose the level that reflects your current experience and check it against the posting.',
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'A relevant example',
    description: 'If useful, describe a project or exercise, what you contributed, and what you learned.',
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Weekly availability',
    description: 'Check the hours you can realistically commit alongside study or other work.',
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Skills and interests',
    description: 'Name the tools or areas you want to work with, and explain how they relate to the role.',
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    id: 7,
    title: 'Why this role',
    description: 'Explain what interests you about this posting and what you hope to learn or contribute.',
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    id: 8,
    title: 'Read the terms',
    description: "Check compensation, work mode, duration, and any other terms listed before submitting.",
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
  },
];

const Features: FC = () => {
  return (
    <section className="dark:bg-background-6 bg-white py-[100px] xl:py-[160px]">
      <div className="main-container">
        <div className="mb-12 text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-green mb-5 !normal-case">Application checklist</span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2>What to prepare</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="text-secondary dark:text-accent text-xl font-medium mt-3 mb-2">
              Start with the specific posting.
            </p>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto max-w-[680px] text-secondary/80 dark:text-accent/80">
              Keep answers specific to the role. The posting and application form are the source for what to provide.
            </p>
          </RevealAnimation>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <RevealAnimation key={item.id} delay={0.2 + (index % 4) * 0.1}>
                <div className="bg-background-2 dark:bg-background-5 flex h-full flex-col justify-between space-y-4 rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="space-y-4">
                    <div className="bg-background-1 dark:bg-background-6 flex size-12 items-center justify-center rounded-xl text-secondary dark:text-accent shadow-sm">
                      <Icon className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-heading-6 mb-2 font-normal">{item.title}</h3>
                      <p className="text-secondary/80 dark:text-accent/80 text-tagline-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealAnimation>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
