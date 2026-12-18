import ServiceEditorialPage from '@/components/services/ServiceEditorialPage';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Agent Workflow Features | Arlo Technologies',
  'Define an agent’s inputs, allowed actions, review points, and records before choosing how much of a workflow to automate.',
  '/features',
);

const sections = [
  { title: 'Define the inputs', description: 'List which records, documents, and messages an agent can use. Identify their owners and decide what happens when a source is missing or out of date.' },
  { title: 'Separate reading from acting', description: 'Set which information the agent can read, what it can suggest, and which actions it can take. Keep sensitive or irreversible decisions under explicit approval.', link: { href: '/security', label: 'See how security boundaries are discussed' } },
  { title: 'Give exceptions a clear owner', description: 'Decide who reviews unclear requests, failed connections, or conflicting records. Include enough context for the reviewer to take over.' },
  { title: 'Make the results reviewable', description: 'Plan what your team can inspect afterward: the request, what was proposed, what was approved, and what changed.', link: { href: '/analytics', label: 'Explore workflow pilot measures' } },
];

export default function FeaturesPage() {
  return (
    <ServiceEditorialPage
      eyebrow="Agent workflow features"
      title="What to define before an agent goes live"
      introduction="Agree on the inputs it can use, the actions it can take, who reviews exceptions, and what the team can inspect afterward. Set these boundaries before choosing how much of the work to automate."
      sectionsTitle="Decisions to make before a pilot"
      sections={sections}
      processTitle="Test the boundaries before rollout"
      steps={[
        'Choose one request the pilot should handle from intake to handoff.',
        'Test one normal request, one unclear request, and a case where a system is unavailable.',
        'Check that staff can see the outcome, review exceptions, and interrupt work if needed.',
      ]}
      ctaTitle="Start with one task"
      ctaDescription="Tell us who does it, how they do it today, and where they get stuck. If you can, include a screenshot or a short example without private data."
      ctaLabel="Discuss your requirements"
    />
  );
}
