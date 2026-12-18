import ServiceEditorialPage from '@/components/services/ServiceEditorialPage';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Website and Software Capabilities | Arlo Technologies',
  'See how Arlo scopes website, application, automation, and handoff capabilities around real user tasks.',
  '/features',
);

const sections = [
  {
    title: 'Publish and maintain a website',
    description: 'Plan the pages, listings, forms, and publishing roles your site needs. Set aside a place for content editors to correct or update the site without rebuilding a page.',
    details: ['Decide who owns content after launch.', 'Check the main browsing and inquiry paths on phones.'],
    link: { href: '/services', label: 'Explore website and application services' },
  },
  {
    title: 'Give customers or staff a place to work',
    description: 'An app can give people one place to see requests, complete actions, and understand what happens next. Start with one core task, then define what different users should be allowed to see and change.',
    details: ['Map roles and permissions to actual tasks.', 'Design empty, loading, error, and success states.'],
  },
  {
    title: 'Automate the handoffs',
    description: 'Connect the tools you already use or route repeatable tasks to software. Make exceptions visible so staff can retry a step, correct a record, or take over when needed.',
    details: ['Choose one trigger and define a successful outcome.', 'Agree when a person must review the result.'],
    link: { href: '/integration', label: 'See how integration projects are scoped' },
  },
  {
    title: 'Prepare for release and handoff',
    description: 'Decide how changes reach production, who can make them, and who responds if a release has to be undone. The handoff scope depends on the tools and environments in the project.',
    details: ['Agree which tasks must pass before launch.', 'Record where to find guides, configuration, and support contacts.'],
  },
];

export default function FeaturesPage() {
  return (
    <ServiceEditorialPage
      eyebrow="Software capabilities"
      title="Decide what your software needs to do"
      introduction="Start with the tasks people need to finish. The features below are building blocks for a project, not a list of modules included with every build."
      sectionsTitle="What you can scope with Arlo"
      sections={sections}
      processTitle="Turn a feature list into a release plan"
      steps={[
        'Choose the first user journey that has to work end to end.',
        'List which data, roles, and integrations it needs. Park anything that isn’t required for that journey.',
        'Agree how to test the journey, what must be handed over, and who will own it after launch.',
      ]}
      ctaTitle="Start with one task"
      ctaDescription="Tell us who does it, how they do it today, and where they get stuck. If you can, include a screenshot or a short example without private data."
      ctaLabel="Discuss your requirements"
    />
  );
}
