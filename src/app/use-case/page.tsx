import ServiceEditorialPage from '@/components/services/ServiceEditorialPage';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'AI Agent Use Cases | Arlo Technologies',
  'Explore illustrative AI workflows for inquiry triage, support drafts, sales follow-up, and stalled requests.',
  '/use-case',
);

const sections = [
  { title: 'Triage an inquiry', description: 'Read a new request, identify the topic, and suggest an owner. A person reviews unclear requests.' },
  { title: 'Draft a support reply', description: 'Find the relevant policy and propose a reply. A teammate handles exceptions and decides whether to send it.', link: { href: '/whitepaper/automating-customer-support-with-ai', label: 'Read the customer support automation guide' } },
  { title: 'Prepare a lead follow-up', description: 'Summarize the conversation and flag missing details. Let sales approve the next message.' },
  { title: 'Hand off a stalled request', description: 'Capture what was tried, what failed, and what the reviewer needs to do next.', link: { href: '/whitepaper/from-automation-to-connected-workflows', label: 'Read the connected workflows guide' } },
];

export default function UseCasesPage() {
  return (
    <ServiceEditorialPage
      eyebrow="Use cases"
      title="What could an agent take off your team’s plate?"
      introduction="These are examples of workflows we could scope and test. They are not live product features or client outcomes."
      sectionsTitle="Illustrative agent workflows"
      sections={sections}
      processTitle="Choose the first workflow to improve"
      steps={[
        'Describe how the task works today and where time, information, or accountability gets lost.',
        'Agree what a smaller first release should change and what needs to stay manual.',
        'Pick a measure for the pilot, such as time to assignment, correct escalations, or staff corrections.',
      ]}
      ctaTitle="Have a similar problem?"
      ctaDescription="Tell us where work slows down and who is affected. An example of one request, order, or report is enough to start."
      ctaLabel="Discuss your use case"
    />
  );
}
