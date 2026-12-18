import ProcessFaq from '@/components/process/ProcessFaq';
import ProcessStep from '@/components/process/ProcessStep';
import ProcessCTA from '@/components/process/ProcessCTA';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Workflow Pilot & Delivery Process | Arlo Technologies',
  'Map one real workflow, agree on permissions and review, test difficult cases, and decide whether to expand after a pilot.',
  '/process',
);

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <ProcessStep />
      <ProcessFaq />
      <ProcessCTA />
    </main>
  );
};

export default page;
