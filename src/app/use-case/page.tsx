import ServiceEditorialPage from '@/components/services/ServiceEditorialPage';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Software and Automation Use Cases | Arlo Technologies',
  'Explore illustrative solutions for order intake, lead routing, self-service portals, and reporting.',
  '/use-case',
);

const sections = [
  {
    title: 'Route inquiries to the right team',
    description: 'Illustrative example: a growing business receives forms in a shared inbox, where repeat inquiries and unassigned requests are easy to miss.',
    details: ['Build: collect essential fields, identify possible duplicates, and suggest an owner.', 'Check: an incomplete submission still appears for review, and a staff member can correct the routing.'],
    link: { href: '/case-study/business-process-automation-ai-agents', label: 'Read the workflow automation case study' },
  },
  {
    title: 'Help customers find what they need',
    description: 'Illustrative example: an online store has a growing catalog, but a visitor on a phone struggles to filter products or see what’s available.',
    details: ['Build: organize categories, product information and filters around common shopping tasks.', 'Check: shoppers can find, compare, and reach the next step without losing their place.'],
    link: { href: '/case-study/ecommerce-website-product-discovery', label: 'Read the product discovery case study' },
  },
  {
    title: 'Give customers a way to check status',
    description: 'Illustrative example: people send support emails to ask the same questions about the status of their requests.',
    details: ['Build: show the last update and next action for each request; offer an easy way to contact staff.', 'Check: users can only see their own requests, and overdue requests stay visible to the team.'],
    link: { href: '/case-study/customer-self-service-portal', label: 'Read the self-service portal case study' },
  },
  {
    title: 'Turn weekly exports into a useful report',
    description: 'Illustrative example: an operations team assembles figures from several spreadsheets and spends the meeting checking which export is current.',
    details: ['Build: agree the source for each measure, combine the records and flag missing inputs.', 'Check: the report states when it was updated and can be reconciled against sample source records.'],
    link: { href: '/analytics', label: 'Explore reporting and dashboards' },
  },
];

export default function UseCasesPage() {
  return (
    <ServiceEditorialPage
      eyebrow="Use cases"
      title="Start with a problem your team can point to"
      introduction="These examples show how to turn a recurring problem into a software brief. They describe what we could scope and test, not guaranteed results or claims about past clients."
      sectionsTitle="Illustrative projects"
      sections={sections}
      processTitle="Choose the first workflow to improve"
      steps={[
        'Describe how the task works today and where time, information, or accountability gets lost.',
        'Agree what a smaller first release should change and what needs to stay manual.',
        'Pick a way to check the improvement, such as fewer unassigned requests or a report that reconciles with its source.',
      ]}
      ctaTitle="Have a similar problem?"
      ctaDescription="Tell us where work slows down and who is affected. An example of one request, order, or report is enough to start."
      ctaLabel="Discuss your use case"
    />
  );
}
