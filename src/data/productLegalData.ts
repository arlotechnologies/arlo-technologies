export type ProductSlug = 'arlo-auth' | 'samvad-messenger' | 'samraksha' | 'sandesh-ai' | 'sampark-ai';

export type LegalDocKind = 'legal' | 'privacy-policy' | 'terms';

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ProductLegalConfig {
  slug: ProductSlug;
  name: string;
  category: string;
  productHref: string;
  effectiveDate: string;
  lastUpdated: string;
  legalHubSummary: string;
  privacySections: LegalSection[];
  termsSections: LegalSection[];
}

export const PRODUCT_SLUGS: ProductSlug[] = [
  'arlo-auth',
  'samvad-messenger',
  'samraksha',
  'sandesh-ai',
  'sampark-ai',
];

const COMPANY_CONTACT_PARAGRAPHS = [
  'Arlo Technologies operates from Hyderabad, Telangana, India. For privacy requests, data access or deletion inquiries, or legal notices regarding this product, contact us at contact@arlotechnologies.in.',
  'Grievance Redressal Officer: Arlo Technologies Compliance & Legal Desk, H No. 11, 13-746, Road No. 5, Dwarka Nagar, Kothapet, Hyderabad, Telangana 500102, India. Email: contact@arlotechnologies.in | Phone: +91 9494900475.',
];

export const productLegalData: Record<ProductSlug, ProductLegalConfig> = {
  'arlo-auth': {
    slug: 'arlo-auth',
    name: 'Arlo Auth',
    category: 'Authentication as a Service (AuthaaS)',
    productHref: '/products/arlo-auth',
    effectiveDate: 'December 6, 2026',
    lastUpdated: 'December 6, 2026',
    legalHubSummary:
      'Governing legal disclosures, Privacy Policy, and Terms of Service for Arlo Auth (auth.arlotechnologies.in), developed by Arlo Technologies.',
    privacySections: [
      {
        id: 'sec-scope',
        title: '1. Scope & Controller Information',
        paragraphs: [
          'This Privacy Policy explains how Arlo Technologies collects, processes, and protects personal data when developers, organizations, and end users interact with Arlo Auth (auth.arlotechnologies.in) and its authentication APIs.',
        ],
      },
      {
        id: 'sec-data',
        title: '2. Information We Process',
        paragraphs: ['Depending on how Arlo Auth is configured for a workspace or application, we may process:'],
        bullets: [
          'Developer & Workspace Data: account email, organization/workspace name, project configuration, and billing tier metadata.',
          'End-User Identity Data: email address, hashed password credentials, email verification status, and optional TOTP MFA enrollment metadata.',
          'OAuth Connection Data: profile identifiers and email addresses returned by configured providers such as Google or GitHub via PKCE OAuth.',
          'Security & Session Telemetry: access/refresh token metadata, IP addresses, user-agent strings, rate-limiting counters, and authentication audit logs.',
        ],
      },
      {
        id: 'sec-purpose',
        title: '3. How We Use Information',
        paragraphs: ['We process authentication data strictly to provide and secure identity services:'],
        bullets: [
          'Authenticating users, issuing short-lived access tokens, and rotating single-use refresh tokens.',
          'Delivering transactional emails (verification OTPs, password resets, invitations, and security alerts) via Arlo Auth Studio.',
          'Enforcing rate limits, redirect URL allowlists, TOTP MFA policies, and emergency lockdown protections.',
        ],
      },
      {
        id: 'sec-security',
        title: '4. Security & Data Protection',
        paragraphs: [
          'Arlo Auth uses HTTPS transport, cryptographic password hashing, AES-GCM encryption for stored OAuth provider secrets, and single-use refresh token rotation.',
          'We do not claim third-party compliance certifications (such as SOC 2 or ISO) unless independently audited and explicitly published.',
        ],
      },
      {
        id: 'sec-rights',
        title: '5. Your Rights & Retention (DPDP Act, 2023)',
        paragraphs: [
          'Under India’s Digital Personal Data Protection Act, 2023, users may request access, correction, or erasure of their personal data, subject to statutory retention obligations for security audit logs.',
        ],
      },
      {
        id: 'sec-contact',
        title: '6. Contact & Grievance Officer',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
    termsSections: [
      {
        id: 'sec-acceptance',
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By creating an Arlo Auth workspace, integrating Arlo Auth APIs, or signing in through Arlo Auth, you agree to these Terms of Service and Arlo Technologies’ Privacy Policy.',
        ],
      },
      {
        id: 'sec-accounts',
        title: '2. Developer Workspaces & Allowed Return URLs',
        paragraphs: [
          'Developers are responsible for safeguarding private credentials, configuring accurate Allowed return URLs (HTTPS required in Production), and complying with third-party OAuth provider terms (Google, GitHub).',
        ],
      },
      {
        id: 'sec-plans',
        title: '3. Subscription Plans & Watermarks',
        paragraphs: [
          'Starter is offered free for independent developers with core authentication and 3 starter email templates bearing the "Powered by Arlo" watermark. Pro and Premium plans offer expanded capabilities; removal of the Arlo watermark is reserved for the Premium plan.',
        ],
      },
      {
        id: 'sec-aup',
        title: '4. Acceptable Use',
        paragraphs: ['You must not use Arlo Auth to:'],
        bullets: [
          'Send unsolicited bulk emails, phishing messages, or deceptive authentication prompts.',
          'Bypass rate limits, probe workspaces you do not own, or store unlawful content.',
        ],
      },
      {
        id: 'sec-liability',
        title: '5. Disclaimers & Governing Law',
        paragraphs: [
          'Arlo Auth is provided on an "as available" basis without unverified uptime guarantees. These Terms are governed by the laws of India, with courts in Hyderabad, Telangana having jurisdiction.',
        ],
      },
      {
        id: 'sec-contact',
        title: '6. Contact & Legal Notices',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
  },

  'samvad-messenger': {
    slug: 'samvad-messenger',
    name: 'Samvad Messenger',
    category: 'Communication Technology · Messaging Platform',
    productHref: '/products/samvad-messenger',
    effectiveDate: 'December 6, 2026',
    lastUpdated: 'December 6, 2026',
    legalHubSummary:
      'Governing legal disclosures, Privacy Policy, and Terms of Service for Samvad Messenger (samvad-messenger.web.app), developed by Arlo Technologies.',
    privacySections: [
      {
        id: 'sec-scope',
        title: '1. Scope & Overview',
        paragraphs: [
          'This Privacy Policy describes how Arlo Technologies handles personal information when you use Samvad Messenger (https://samvad-messenger.web.app/), our web-based messaging and communication platform.',
        ],
      },
      {
        id: 'sec-data',
        title: '2. Information We Process',
        paragraphs: ['To deliver real-time messaging and connected experiences, Samvad Messenger may process:'],
        bullets: [
          'Account Information: name, email address, and authentication credentials.',
          'Communication Content: messages, group conversation metadata, and shared media or files you choose to send.',
          'Technical & Diagnostic Data: browser/device metadata and connection logs needed for reliable delivery and abuse prevention.',
        ],
      },
      {
        id: 'sec-purpose',
        title: '3. How We Use & Protect Data',
        paragraphs: [
          'We use this data solely to operate messaging features, maintain account security, deliver shared media, and improve platform reliability. We do not sell personal conversation data to third parties.',
        ],
      },
      {
        id: 'sec-rights',
        title: '4. Retention, Deletion & User Rights',
        paragraphs: [
          'Users may request account deletion, data access, or correction in accordance with India’s Digital Personal Data Protection Act, 2023.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Grievance Officer',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
    termsSections: [
      {
        id: 'sec-acceptance',
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing or using Samvad Messenger, you agree to be bound by these Terms of Service and all applicable laws.',
        ],
      },
      {
        id: 'sec-conduct',
        title: '2. Acceptable Communication & Conduct',
        paragraphs: ['Users must use Samvad Messenger responsibly and must not:'],
        bullets: [
          'Transmit unlawful, harassing, defamatory, or infringing content.',
          'Distribute malware, spam, or automated unsolicited messages.',
          'Attempt unauthorized access to other user accounts or platform infrastructure.',
        ],
      },
      {
        id: 'sec-ip',
        title: '3. User Content & Intellectual Property',
        paragraphs: [
          'You retain ownership of the messages and files you share. Arlo Technologies retains all rights to the Samvad Messenger software, branding, and interface.',
        ],
      },
      {
        id: 'sec-law',
        title: '4. Disclaimers & Governing Law',
        paragraphs: [
          'Samvad Messenger is provided "as is" and "as available". These Terms are governed by the laws of India, with exclusive jurisdiction in Hyderabad, Telangana.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Legal Notices',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
  },

  samraksha: {
    slug: 'samraksha',
    name: 'Samraksha',
    category: 'Digital Security · Personal Digital Vault',
    productHref: '/products/samraksha',
    effectiveDate: 'December 6, 2026',
    lastUpdated: 'December 6, 2026',
    legalHubSummary:
      'Governing legal disclosures, Privacy Policy, and Terms of Service for the Samraksha web-based personal digital vault, developed by Arlo Technologies.',
    privacySections: [
      {
        id: 'sec-scope',
        title: '1. Scope & Overview',
        paragraphs: [
          'This Privacy Policy applies to the Samraksha web application, a personal digital vault developed by Arlo Technologies for storing, organizing, and managing important documents.',
        ],
      },
      {
        id: 'sec-data',
        title: '2. Information We Process',
        paragraphs: ['Samraksha processes only the information necessary to provide secure document management:'],
        bullets: [
          'Account & Authentication Data: email address, hashed password credentials, and session tokens.',
          'Vault Documents & Metadata: files you upload, categories, tags, and optional expiry dates.',
          'Security & Operational Logs: server-side access control and error diagnostics.',
        ],
      },
      {
        id: 'sec-security',
        title: '3. Security Practices',
        paragraphs: [
          'Samraksha emphasizes HTTPS communication, server-side authorization and access controls, strong password hashing, input validation, and environment-based credential management.',
        ],
      },
      {
        id: 'sec-rights',
        title: '4. User Rights & Data Deletion',
        paragraphs: [
          'You remain in control of your uploaded documents and may update or delete files or request full account erasure under the Digital Personal Data Protection Act, 2023.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Grievance Officer',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
    termsSections: [
      {
        id: 'sec-acceptance',
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By using the Samraksha web application, you agree to these Terms of Service and acknowledge that you are responsible for maintaining the confidentiality of your account credentials.',
        ],
      },
      {
        id: 'sec-ownership',
        title: '2. Document Ownership & Responsibility',
        paragraphs: [
          'You retain full ownership of all documents uploaded to Samraksha. You represent that you have the legal right to store and manage the files you upload and will not upload unlawful or malicious files.',
        ],
      },
      {
        id: 'sec-reminders',
        title: '3. Expiry Reminders & Availability',
        paragraphs: [
          'Document expiry tracking and reminders are provided as convenience tools. Users remain solely responsible for renewing official identification, financial, or legal documents on time.',
        ],
      },
      {
        id: 'sec-law',
        title: '4. Governing Law',
        paragraphs: [
          'These Terms are governed by the laws of India, with courts in Hyderabad, Telangana having jurisdiction.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Legal Notices',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
  },

  'sandesh-ai': {
    slug: 'sandesh-ai',
    name: 'Sandesh AI',
    category: 'Artificial Intelligence · Marketing Automation',
    productHref: '/products/sandesh-ai',
    effectiveDate: 'December 6, 2026',
    lastUpdated: 'December 6, 2026',
    legalHubSummary:
      'Governing legal disclosures, Privacy Policy, and Terms of Service for Sandesh AI (sandeshai.online), developed by Arlo Technologies.',
    privacySections: [
      {
        id: 'sec-scope',
        title: '1. Scope & Overview',
        paragraphs: [
          'This Privacy Policy describes how Arlo Technologies handles business and customer data within Sandesh AI (https://www.sandeshai.online/), our AI-powered business communication and marketing automation platform.',
        ],
      },
      {
        id: 'sec-data',
        title: '2. Data Processed by Sandesh AI',
        paragraphs: ['Sandesh AI processes data provided by business users and their connected workflows:'],
        bullets: [
          'Business Account Data: user credentials, role-based access settings, and workspace configurations.',
          'Lead & Conversation Data: contact records, Hot/Warm/Cold lead classifications, conversation histories, and follow-up schedules.',
          'AI Processing Data: prompts and conversation context submitted for AI smart replies, summarization, and customer insights.',
        ],
      },
      {
        id: 'sec-ai',
        title: '3. AI & LLM Processing',
        paragraphs: [
          'Sandesh AI integrates large language model inference (including Groq-powered inference where configured) to generate draft replies and insights. Business users should review AI-generated outputs before sending customer communications.',
        ],
      },
      {
        id: 'sec-rights',
        title: '4. Security & DPDP Act Rights',
        paragraphs: [
          'We implement authenticated access, role-based controls, input validation, and protected API communication. Businesses acting as data fiduciaries for their end customers remain responsible for obtaining required customer consents.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Grievance Officer',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
    termsSections: [
      {
        id: 'sec-acceptance',
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing Sandesh AI (https://www.sandeshai.online/), you agree to these Terms of Service on behalf of yourself or your organization.',
        ],
      },
      {
        id: 'sec-ai-use',
        title: '2. AI-Assisted Outputs & Human Review',
        paragraphs: [
          'AI-generated replies, lead classifications, and summaries are assistive tools and may occasionally be inaccurate. You are responsible for reviewing automated messages and outreach campaigns before deployment.',
        ],
      },
      {
        id: 'sec-outreach',
        title: '3. Marketing & Outreach Compliance',
        paragraphs: [
          'You agree to comply with all applicable anti-spam, telemarketing, and data protection laws when using Sandesh AI for customer outreach and automated follow-ups.',
        ],
      },
      {
        id: 'sec-law',
        title: '4. Governing Law',
        paragraphs: [
          'These Terms are governed by the laws of India, with courts in Hyderabad, Telangana having jurisdiction.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Legal Notices',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
  },

  'sampark-ai': {
    slug: 'sampark-ai',
    name: 'Sampark AI',
    category: 'Artificial Intelligence · WhatsApp Automation',
    productHref: '/products/sampark-ai',
    effectiveDate: 'December 6, 2026',
    lastUpdated: 'December 6, 2026',
    legalHubSummary:
      'Governing legal disclosures, Privacy Policy, and Terms of Service for Sampark AI, developed by Arlo Technologies.',
    privacySections: [
      {
        id: 'sec-scope',
        title: '1. Scope & Overview',
        paragraphs: [
          'This Privacy Policy explains how Arlo Technologies processes data within Sampark AI, our AI-powered WhatsApp business automation platform.',
        ],
      },
      {
        id: 'sec-data',
        title: '2. Information We Process',
        paragraphs: ['Sampark AI processes business and messaging data required to automate WhatsApp workflows:'],
        bullets: [
          'Business Account & Integration Credentials: account authentication data and WhatsApp Business Platform API configurations.',
          'Conversation & Workflow Data: incoming customer inquiries, AI-assisted responses, invoice/appointment workflow metadata, and follow-up schedules.',
          'Webhook & Delivery Telemetry: message delivery statuses and error logs for operational reliability.',
        ],
      },
      {
        id: 'sec-meta',
        title: '3. Meta & WhatsApp Business Platform Compliance',
        paragraphs: [
          'All WhatsApp integrations must adhere to applicable Meta and WhatsApp Business Platform policies, including obtaining explicit customer opt-in consent and using approved message templates where required.',
        ],
      },
      {
        id: 'sec-rights',
        title: '4. Security & Data Protection',
        paragraphs: [
          'Sampark AI uses access-controlled business accounts, environment-based secret management, input validation, and protected API integrations.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Grievance Officer',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
    termsSections: [
      {
        id: 'sec-acceptance',
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By using Sampark AI, you agree to these Terms of Service and confirm that your business is authorized to connect its WhatsApp Business account.',
        ],
      },
      {
        id: 'sec-whatsapp',
        title: '2. WhatsApp Policy & Consent Obligations',
        paragraphs: [
          'You are solely responsible for complying with Meta’s WhatsApp Business Messaging Policy, obtaining verifiable user opt-in before initiating automated messages, and honoring opt-out requests immediately.',
        ],
      },
      {
        id: 'sec-ai',
        title: '3. Conversational AI Disclaimers',
        paragraphs: [
          'AI-generated responses and workflow automations are designed to assist customer communication. Businesses remain responsible for verifying pricing, invoice, healthcare, or contractual information communicated to customers.',
        ],
      },
      {
        id: 'sec-law',
        title: '4. Governing Law',
        paragraphs: [
          'These Terms are governed by the laws of India, with courts in Hyderabad, Telangana having jurisdiction.',
        ],
      },
      {
        id: 'sec-contact',
        title: '5. Contact & Legal Notices',
        paragraphs: COMPANY_CONTACT_PARAGRAPHS,
      },
    ],
  },
};
