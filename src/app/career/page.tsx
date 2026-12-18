import CareerCTA from '@/components/career/CareerCTA';
import CareerContent from '@/components/career/CareerContent';
import Features from '@/components/career/Features';
import Positions from '@/components/career/Positions';
import { getOpenCareerPositions } from '@/utils/careerOpenings';
import { generateMetadata } from '@/utils/generateMetaData';

export const dynamic = 'force-dynamic';

export const metadata = generateMetadata(
  'Careers & Internships | Arlo Technologies',
  'Check current openings and internship opportunities at Arlo Technologies.',
  '/career',
);

export default function Career() {
  const positions = getOpenCareerPositions();
  return (
    <main className="bg-background-3 dark:bg-background-5">
      <CareerContent />
      <Positions positions={positions} />
      {positions.length > 0 ? <><Features /><CareerCTA /></> : null}
    </main>
  );
}
