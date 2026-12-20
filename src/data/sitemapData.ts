export interface SitemapItem {
  id: string;
  name: string;
  href: string;
  description: string;
  badge?: string;
  keywords: string[];
}

export interface SitemapCategory {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  items: SitemapItem[];
}

export const sitemapCategories: SitemapCategory[] = [
  {
    id: 'discover-arlo',
    name: 'Discover Arlo',
    eyebrow: 'Company & Vision',
    description:
      'Explore the foundations of Arlo Technologies, our people, our engineering methodology, and the partnerships shaping modern digital solutions.',
    items: [
      {
        id: 'home',
        name: 'Home',
        href: '/',
        description: 'The front door to Arlo Technologies, featuring our core vision, portfolio highlights, and intelligent solutions.',
        badge: 'Main',
        keywords: ['home', 'landing', 'start', 'main', 'overview', 'ecosystem'],
      },
      {
        id: 'about-us',
        name: 'About Us',
        href: '/about',
        description: 'What the Hyderabad studio builds, how we approach the work, and how to start a project.',
        badge: 'Company',
        keywords: ['about', 'company', 'story', 'mission', 'values', 'vision', 'team'],
      },
      {
        id: 'our-process',
        name: 'Our Process',
        href: '/process',
        description: 'The end-to-end engineering methodology, collaborative design cycles, and delivery standards behind our client work.',
        badge: 'Methodology',
        keywords: ['process', 'how we work', 'methodology', 'agile', 'workflow', 'delivery', 'sprint'],
      },
      {
        id: 'careers',
        name: 'Careers',
        href: '/career',
        description: 'Current job and internship openings, when applications are open.',
        badge: 'Careers',
        keywords: ['career', 'careers', 'jobs', 'hiring', 'openings', 'culture', 'work with us'],
      },
      {
        id: 'portfolio',
        name: 'Portfolio',
        href: '/portfolio',
        description: 'The creative portfolio and engineering showcase of Arlo Technologies, featuring selected works and technology solutions.',
        badge: 'Portfolio',
        keywords: ['portfolio', 'creative portfolio', 'showcase', 'work', 'projects'],
      },
      {
        id: 'selected-work',
        name: 'Selected Work',
        href: '/case-study',
        description: 'Client-site profiles, project artwork, and practical design takeaways.',
        badge: 'Portfolio',
        keywords: ['selected work', 'work', 'portfolio', 'projects', 'clients', 'case studies'],
      },
      {
        id: 'contact-us',
        name: 'Contact Us',
        href: '/contact-us',
        description: 'Email or call Arlo, share a project brief, or find the Kothapet office on Google Maps.',
        badge: 'Connect',
        keywords: ['contact', 'email', 'phone', 'office', 'hyderabad', 'talk', 'enquiry', 'reach out'],
      },
    ],
  },
  {
    id: 'products-solutions',
    name: 'Products & Solutions',
    eyebrow: 'Platform & Engineering',
    description:
      'Engineered products, intelligent services, and modular components designed to scale business operations and software velocity.',
    items: [
      {
        id: 'authenticator',
        name: 'Arlo Authenticator',
        href: '/authenticator',
        description: 'Generate two-factor sign-in codes offline on Android and manage encrypted backups.',
        keywords: ['authenticator', 'TOTP', '2FA', 'Google Drive'],
      },
      {
        id: 'product-catalog',
        name: 'Products',
        href: '/products',
        description: 'Explore Arlo Technologies products for identity, messaging, document storage, and business workflows.',
        badge: 'Catalog',
        keywords: ['products', 'apps', 'software', 'catalog'],
      },
      {
        id: 'sanraksha',
        name: 'Sanraksha Document Vault',
        href: '/sanraksha',
        description: 'Offline-first, hardware-encrypted personal and family document vault for Android with zero cloud transmission.',
        badge: 'Product',
        keywords: ['sanraksha', 'vault', 'document vault', 'android app', 'offline', 'encryption', 'aadhaar masking', 'glovebox'],
      },
      {
        id: 'features',
        name: 'Features',
        href: '/features',
        description: 'Browse the engineering, automation, web, and design capabilities Arlo offers.',
        badge: 'Core',
        keywords: ['features', 'capabilities', 'automation', 'speed', 'scale', 'modularity'],
      },
      {
        id: 'our-services',
        name: 'Our Services',
        href: '/services',
        description: 'Full-spectrum software engineering, AI agent implementation, cloud infrastructure, and modern web applications.',
        badge: 'Services',
        keywords: ['services', 'software development', 'ai agents', 'web development', 'cloud', 'design', 'engineering'],
      },
      {
        id: 'integrations',
        name: 'Integrations',
        href: '/integration',
        description: 'Compare technology options for connecting tools, moving data, and sharing sign-in.',
        badge: 'Connectivity',
        keywords: ['integrations', 'api', 'connectors', 'webhooks', 'crm', 'database', 'tools'],
      },
      {
        id: 'use-cases',
        name: 'Use Cases',
        href: '/use-case',
        description: 'Practical industry solutions for finance, healthcare, SaaS, commerce, and complex operational workflows.',
        badge: 'Applications',
        keywords: ['use cases', 'industry', 'applications', 'scenarios', 'healthcare', 'fintech', 'saas'],
      },
      {
        id: 'analytics',
        name: 'Analytics',
        href: '/analytics',
        description: 'Analytics and reporting capabilities for client projects.',
        badge: 'Insights',
        keywords: ['analytics', 'metrics', 'insights', 'dashboards', 'telemetry', 'reporting', 'data'],
      },
      {
        id: 'pricing',
        name: 'Pricing & Plans',
        href: '/pricing',
        description: 'Unified transparent pricing across website development, custom apps, Arlo products, and ongoing care packages.',
        badge: 'Pricing',
        keywords: ['pricing', 'plans', 'rates', 'cost', 'subscriptions', 'care', 'quote', 'fees'],
      },
    ],
  },
  {
    id: 'knowledge-resources',
    name: 'Knowledge & Resources',
    eyebrow: 'Learning & Research',
    description:
      'Practical publications, tutorials, technical definitions, and research whitepapers explaining modern software and AI technology.',
    items: [
      {
        id: 'blog',
        name: 'Blog',
        href: '/blog',
        description: 'The Arlo Journal: Thought leadership, engineering architecture deep-dives, and practical artificial intelligence essays.',
        badge: 'Journal',
        keywords: ['blog', 'articles', 'journal', 'insights', 'news', 'reading', 'posts'],
      },
      {
        id: 'tutorials',
        name: 'Tutorials',
        href: '/tutorial',
        description: 'Step-by-step guides, code implementations, and hands-on walkthroughs for developers, designers, and system architects.',
        badge: 'Guides',
        keywords: ['tutorials', 'tutorial', 'guides', 'walkthroughs', 'how to', 'code', 'learn'],
      },
      {
        id: 'productivity-glossary',
        name: 'Productivity Glossary',
        href: '/glossary',
        description: 'Plain-English definitions and practical examples for 26 key modern productivity concepts, from AI to Zero Trust.',
        badge: 'Reference',
        keywords: ['glossary', 'definitions', 'terms', 'dictionary', 'productivity', 'concepts', 'az'],
      },
      {
        id: 'whitepapers',
        name: 'Whitepapers',
        href: '/whitepaper',
        description: 'Authoritative research papers exploring intelligent automation, software architecture, cybersecurity, and emerging tech.',
        badge: 'Research',
        keywords: ['whitepapers', 'whitepaper', 'research', 'reports', 'technical papers', 'analysis'],
      },
      {
        id: 'case-studies',
        name: 'Case Studies',
        href: '/case-study',
        description: 'Read project profiles that distinguish public evidence from design takeaways.',
        badge: 'Deep Dive',
        keywords: ['case studies', 'case study', 'results', 'benchmarks', 'client projects', 'architecture'],
      },
    ],
  },
  {
    id: 'support-community',
    name: 'Support & Community',
    eyebrow: 'Assistance & Partnerships',
    description:
      'Direct assistance, platform documentation, referral incentives, and affiliate partnership opportunities across our ecosystem.',
    items: [
      {
        id: 'support-center',
        name: 'Support Center',
        href: '/support',
        description: 'Find the right support channel and what information to include in a request.',
        badge: 'Help Desk',
        keywords: ['support', 'help', 'help desk', 'assistance', 'ticket', 'troubleshooting'],
      },
      {
        id: 'knowledge-base',
        name: 'Knowledge Base',
        href: '/documentation',
        description: 'Comprehensive technical documentation, setup guides, component references, and configuration instructions.',
        badge: 'Docs',
        keywords: ['knowledge base', 'documentation', 'docs', 'manual', 'reference', 'setup', 'guides'],
      },
      {
        id: 'referral-program',
        name: 'Referral Program',
        href: '/referral-program',
        description: 'Reward structure and credit incentives for introducing friends, colleagues, and businesses to Arlo Technologies.',
        badge: 'Rewards',
        keywords: ['referral', 'referral program', 'refer', 'rewards', 'invite', 'share', 'credits'],
      },
      {
        id: 'affiliate-program',
        name: 'Affiliate Program',
        href: '/affiliates',
        description: 'Collaborate with Arlo Technologies as a creator, agency, or consultant to earn recurring partnership commissions.',
        badge: 'Partnership',
        keywords: ['affiliate', 'affiliates', 'affiliate program', 'partners', 'commission', 'earn'],
      },
      {
        id: 'affiliate-policy',
        name: 'Affiliate Policy',
        href: '/affiliate-policy',
        description: 'Operating guidelines, commission schedules, ethical promotional standards, attribution rules, and partner compliance.',
        badge: 'Rules',
        keywords: ['affiliate policy', 'policy', 'rules', 'compliance', 'attribution', 'guidelines'],
      },
    ],
  },
  {
    id: 'trust-legal',
    name: 'Trust & Legal',
    eyebrow: 'Governance & Privacy',
    description:
      'Enterprise security standards, regulatory compliance, platform terms, and customer data protection policies.',
    items: [
      {
        id: 'security',
        name: 'Security',
        href: '/security',
        description: 'Infrastructure hardening, encryption standards, continuous monitoring, and data access controls protecting your assets.',
        badge: 'Protection',
        keywords: ['security', 'compliance', 'encryption', 'data protection', 'soc2', 'audit', 'infrastructure'],
      },
      {
        id: 'terms-conditions',
        name: 'Terms & Conditions',
        href: '/terms-conditions',
        description: 'Master service agreement, platform usage guidelines, intellectual property rights, and commercial provisions.',
        badge: 'Agreement',
        keywords: ['terms', 'terms and conditions', 'terms of service', 'agreement', 'contract', 'legal'],
      },
      {
        id: 'privacy-policy',
        name: 'Privacy Policy',
        href: '/privacy-policy',
        description: 'How we collect, store, safeguard, and manage personal and organizational data in full respect of privacy standards.',
        badge: 'Privacy',
        keywords: ['privacy', 'privacy policy', 'data', 'cookies', 'gdpr', 'confidentiality'],
      },
      {
        id: 'sanraksha-privacy-policy',
        name: 'Sanraksha Privacy Policy',
        href: '/sanraksha/privacy-policy',
        description: 'Official Google Play compliant privacy policy and data governance disclosures for the Sanraksha Android application.',
        badge: 'Product Privacy',
        keywords: ['sanraksha privacy', 'vault privacy', 'android privacy policy', 'dpdp', 'google play data safety'],
      },
      {
        id: 'refund-policy',
        name: 'Refund Policy',
        href: '/refund-policy',
        description: 'Transparent cancellation policies, evaluation periods, eligibility criteria, and payment reimbursement rules.',
        badge: 'Billing',
        keywords: ['refund', 'refund policy', 'cancellation', 'money back', 'billing', 'reimbursement'],
      },
      {
        id: 'legal-hub',
        name: 'Legal Hub & Grievances',
        href: '/legal',
        description: 'Statutory corporate disclosures, Grievance Officer details, AI use policies, and regulatory escalation channels.',
        badge: 'Governance',
        keywords: ['legal', 'legal hub', 'grievance', 'regulatory', 'disclosures', 'compliance', 'officer', 'disclaimer', 'delivery'],
      },
    ],
  },
];

export const allSitemapItems: SitemapItem[] = sitemapCategories.flatMap((c) => c.items);
