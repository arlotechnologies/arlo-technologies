export const agencyServices = [
  {
    slug: 'business-analysis',
    title: 'Business Analysis & Product Discovery',
    description: 'Turn a rough brief into a clear plan for a website, app, or internal software workflow.',
    decisions: ['Who needs the tool and what they need to accomplish', 'What to build first and what can wait', 'How to test the design and measure whether it works'],
    deliverables: ['Workflow and requirements notes', 'A prioritized scope for the first release', 'Delivery milestones and acceptance criteria'],
    fit: 'Useful when stakeholders agree there is a problem but disagree about which feature, role, or workflow to tackle first.',
    inputs: ['A short description of the current workflow and where it breaks down', 'Existing screens, documents, or feedback your team can share safely', 'The people who approve scope and will test the first release'],
    stages: ['Walk through one real task with the people who do it.', 'Sketch the simplest change worth testing and list what stays out of scope.', 'Turn the agreed workflow into a release brief and test scenarios.'],
    example: 'Illustrative example: a small operations team currently approves requests over email. Trace a request from submission to decision before choosing whether the first release needs a portal, a status view, or only better routing.',
  },
  {
    slug: 'big-data-consulting',
    title: 'Data Integration & Reporting',
    description: 'Bring relevant operational data together so reports and dashboards are easier to use and maintain.',
    decisions: ['Which systems hold the source data', 'Which measures the team needs to make decisions', 'What access and refresh frequency each report requires'],
    deliverables: ['A data source map', 'A plan for moving and validating data', 'Dashboard or reporting specifications'],
    fit: 'Useful when a recurring report depends on hand-merged exports, or teams have different definitions for the same measure.',
    inputs: ['A sample report or redacted data export', 'The source system and owner for each key field', 'Who reads the report, when, and what they do with it'],
    stages: ['Trace the figures back to source records.', 'Agree how to count, join, deduplicate, and refresh the data.', 'Test a prototype with known cases, including missing and late records.'],
    example: 'Illustrative example: a store and its finance team report different order totals. Agree how to handle refunds, cancellations, and cut-off times before making either number part of a dashboard.',
  },
  {
    slug: 'business-continuity-management',
    title: 'Application Reliability & Recovery',
    description: 'Identify where a web application or workflow could fail and plan how your team can recover it.',
    decisions: ['Which services and records are critical', 'How the team will detect, triage, and communicate a disruption', 'What should be backed up and how restoration should be tested'],
    deliverables: ['A dependency and risk review', 'An operational checklist for monitoring and recovery', 'A proposed rollout and rollback plan'],
    fit: 'Useful before a launch or migration, or when the same kind of service interruption keeps recurring.',
    inputs: ['A list of applications, dependencies, and who operates them', 'Recent incidents or recurring failures and their business impact', 'Existing backup and restore procedures if available'],
    stages: ['Identify the user journeys that need to come back first.', 'Agree who investigates, who communicates, and what triggers a rollback.', 'Test the proposed restore or rollback in a suitable non-production environment when available.'],
    example: 'Illustrative example: an online store loses payment callbacks. Define how to pause fulfillment, find orders with unclear payment status, and reconcile them before resuming.',
  },
  {
    slug: 'cloud-integration',
    title: 'Cloud Architecture & Integrations',
    description: 'Connect applications, databases, and external services around a clear hosting and deployment plan.',
    decisions: ['Which data and actions need to move between services', 'What to host together and what to keep separate', 'How to handle credentials, retries, and operational handoff'],
    deliverables: ['An architecture and dependency map', 'Integration and hosting recommendations', 'A deployment and verification checklist'],
    fit: 'Useful when an app needs to launch on new hosting, exchange data reliably, or connect with an existing tool without a full rewrite.',
    inputs: ['Current hosting, source and target systems, and any vendor constraints', 'An example record and a list of fields or events that must move', 'Deployment owners, test access, and acceptable downtime'],
    stages: ['Map the data flow, ownership, and credential boundaries.', 'Test one normal exchange and the common failure paths in staging where possible.', 'Define monitoring, retry behavior, rollback, and handoff responsibilities.'],
    example: 'Illustrative example: a storefront needs to send paid orders to a fulfillment tool. Define what marks an order as paid and how to prevent duplicate fulfillment when an event is retried.',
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
