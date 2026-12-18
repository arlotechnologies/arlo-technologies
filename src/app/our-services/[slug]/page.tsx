import { agencyServices, getAgencyService, isRetiredService, retiredServiceSlugs } from '@/data/agencyServices';
import { notFound, permanentRedirect } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...agencyServices.map((service) => service.slug), ...retiredServiceSlugs].map((slug) => ({ slug }));
}

export default async function LegacyServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getAgencyService(slug);
  if (service) permanentRedirect(`/services/${service.slug}`);
  if (isRetiredService(slug)) permanentRedirect('/services');
  notFound();
}
