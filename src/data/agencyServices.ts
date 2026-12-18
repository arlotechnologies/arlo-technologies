export const agencyServices = [
  {
    slug: 'business-analysis',
    title: 'Business Analysis & Product Discovery',
    description: 'Turn a rough brief into a clear plan for a website, app, or internal software workflow.',
    decisions: ['Who needs the tool and what they need to accomplish', 'What to build first and what can wait', 'How to test the design and measure whether it works'],
    deliverables: ['Workflow and requirements notes', 'A prioritized scope for the first release', 'Delivery milestones and acceptance criteria'],
  },
  {
    slug: 'big-data-consulting',
    title: 'Data Integration & Reporting',
    description: 'Bring relevant operational data together so reports and dashboards are easier to use and maintain.',
    decisions: ['Which systems hold the source data', 'Which measures the team needs to make decisions', 'What access and refresh frequency each report requires'],
    deliverables: ['A data source map', 'A plan for moving and validating data', 'Dashboard or reporting specifications'],
  },
  {
    slug: 'business-continuity-management',
    title: 'Application Reliability & Recovery',
    description: 'Identify where a web application or workflow could fail and plan how your team can recover it.',
    decisions: ['Which services and records are critical', 'How the team will detect, triage, and communicate a disruption', 'What should be backed up and how restoration should be tested'],
    deliverables: ['A dependency and risk review', 'An operational checklist for monitoring and recovery', 'A proposed rollout and rollback plan'],
  },
  {
    slug: 'cloud-integration',
    title: 'Cloud Architecture & Integrations',
    description: 'Connect applications, databases, and external services around a clear hosting and deployment plan.',
    decisions: ['Which data and actions need to move between services', 'What to host together and what to keep separate', 'How to handle credentials, retries, and operational handoff'],
    deliverables: ['An architecture and dependency map', 'Integration and hosting recommendations', 'A deployment and verification checklist'],
  },
] as const;

export const retiredServiceSlugs = [
  'automated-background-replacement',
  'batch-image-processing',
  'color-correction-and-enhancement',
] as const;

export function getAgencyService(slug: string) {
  return agencyServices.find((item) => item.slug === slug);
}

export function isRetiredService(slug: string) {
  return retiredServiceSlugs.some((item) => item === slug);
}
