import { isUnsubscribeToken } from '@/lib/newsletter-unsubscribe';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Newsletter preferences || Arlo Technologies',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

type Query = { token?: string | string[]; status?: string | string[] };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<Query> }) {
  const { token, status } = await searchParams;
  const canConfirm = typeof token === 'string' && isUnsubscribeToken(token);
  return (
    <main className="pt-[140px] pb-16 lg:pt-[180px]">
      <section className="main-container max-w-[680px] space-y-5" aria-labelledby="newsletter-heading">
        <h1 id="newsletter-heading" className="text-heading-3">Newsletter preferences</h1>
        {status === 'processed' ? (
          <p>If this link matched a subscription, the address is now unsubscribed.</p>
        ) : status === 'unavailable' ? (
          <p>We couldn&apos;t update your subscription right now. Retry the link from your email or contact us.</p>
        ) : canConfirm ? (
          <form method="post" action={`/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`} className="space-y-4">
            <p>Confirm that you want to stop receiving the Arlo Technologies newsletter.</p>
            <button type="submit" className="btn btn-md btn-primary">Unsubscribe</button>
          </form>
        ) : (
          <p>This unsubscribe link is invalid. Use the link in your latest newsletter or contact us for help.</p>
        )}
        <Link className="inline-flex underline underline-offset-4" href="/contact-us#contact-form">Contact Arlo Technologies</Link>
      </section>
    </main>
  );
}
