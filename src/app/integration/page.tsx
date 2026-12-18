import ServiceEditorialPage from '@/components/services/ServiceEditorialPage';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Software Integrations & Data Flows | Arlo Technologies',
  'Plan how existing tools exchange records and events, with validation, permissions, retries, and handoff.',
  '/integration',
);

const sections = [
  {
    title: 'Connect a website or store',
    description: 'Define what should happen when someone submits a form, places an order, or completes a payment. The existing platform determines what its API, events, or exports can provide.',
    details: ['Identify the source of truth for customers, orders, and status.', 'Test cancellation and duplicate-event handling as well as the happy path.'],
  },
  {
    title: 'Share records between business tools',
    description: 'Agree which tool can edit each field and how changes move to the other system. This matters when different staff use different tools to manage the same record.',
    details: ['Map IDs, required fields, missing values, and conflicts.', 'Decide if changes need to move immediately or in batches.'],
  },
  {
    title: 'Route a workflow through automation',
    description: 'Connect an intake point to a queue for the next task. Use rules where they are reliable; when text needs interpretation, make the uncertain cases easy to review.',
    details: ['Define what information the automation can access.', 'Keep a record of failures and give an owner a way to handle them.'],
  },
  {
    title: 'Protect the rollout and handoff',
    description: 'Review vendor access, limits, test environments and any approved third-party costs before committing to a delivery plan. Document who owns credentials and maintenance after release.',
    details: ['Use test records and least-privilege access where the vendor supports it.', 'Agree an error-handling, replay, and rollback plan before switching traffic.'],
    link: { href: '/services/cloud-integration', label: 'Explore the architecture and integration service' },
  },
];

export default function IntegrationPage() {
  return (
    <ServiceEditorialPage
      eyebrow="Integrations"
      title="Connect the tools your workflow already uses"
      introduction="Start with the record or event that moves work forward. Decide which system owns it, what the agent can read or update, and how your team catches failed or repeated actions. Confirm available connectors with Arlo before planning a rollout."
      sectionsTitle="Common integration projects"
      sections={sections}
      processTitle="What we need to assess a connection"
      steps={[
        'Name the source and target tools, the event that starts the work, and the team responsible for each system.',
        'Share one representative record or workflow with sensitive details removed, plus any required update frequency.',
        'Check available APIs, events, exports, test accounts, and limits before agreeing to a build.',
      ]}
      ctaTitle="Tell us what needs to move"
      ctaDescription="Send the tools you use and a plain-language example: when a paid order arrives, create a fulfillment task for the operations team. Don’t send API keys, credentials, or live personal data."
      ctaLabel="Discuss an integration"
    />
  );
}
