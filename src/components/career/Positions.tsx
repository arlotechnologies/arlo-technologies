import type { IPosition } from '@/interface';
import Link from 'next/link';

export default function Positions({ positions }: { positions: IPosition[] }) {
  return (
    <section id="open-positions" className="scroll-mt-24 pb-16 lg:pb-24" aria-labelledby="open-positions-heading">
      <div className="main-container">
        <h2 id="open-positions-heading">Current openings</h2>
        {positions.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
            <p>There are no open roles or internships listed right now. Check this page for new postings before preparing or sending an application.</p>
          </div>
        ) : (
          <ul className="mt-6 grid list-none gap-6 md:grid-cols-2">
            {positions.map((position) => (
              <li key={position.slug} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
                <h3 className="text-xl font-semibold"><Link href={`/career/${position.slug}`}>{position.title}</Link></h3>
                <p className="mt-2">{position.shortDescription}</p>
                {position.expirationDate && <p className="mt-3 text-sm">Apply by {position.expirationDate}</p>}
                <Link href={`/career/${position.slug}`} className="mt-4 inline-block font-medium underline">Read the requirements and apply</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
