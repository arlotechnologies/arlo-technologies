import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import { getAllCaseStudies } from '@/data/caseStudies';
import { PRODUCT_SLUGS } from '@/data/productLegalData';
import getMarkDownData from '@/utils/getMarkDownData';

const BASE_URL = 'https://arlotechnologies.in';

type SitemapEntry = { url: string; lastModified?: string };

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const markdownRoutes = (folder: string, prefix: string): string[] =>
  getMarkDownData(folder).map((entry) => `${prefix}/${encodeURIComponent(entry.slug)}`);

export async function GET() {
  const staticRoutes = [
    '',
    '/about',
    '/process',
    '/career',
    '/services',
    '/features',
    '/integration',
    '/use-case',
    '/analytics',
    '/projects',
    '/case-study',
    '/success-stories',
    '/blog',
    '/tutorial',
    '/glossary',
    '/whitepaper',
    '/support',
    '/documentation',
    '/referral-program',
    '/affiliates',
    '/affiliate-policy',
    '/security',
    '/terms-conditions',
    '/privacy-policy',
    '/refund-policy',
    '/pricing',
    '/legal',
    '/products',
    '/products/arlo-auth',
    '/products/samvad-messenger',
    '/products/samraksha',
    '/products/sandesh-ai',
    '/products/sampark-ai',
    ...PRODUCT_SLUGS.flatMap((slug) => [
      `/products/${slug}/legal`,
      `/products/${slug}/privacy-policy`,
      `/products/${slug}/terms`,
    ]),
    '/sanraksha',
    '/sanraksha/privacy-policy',
    '/contact-us',
    '/team',
    '/customer',
    '/testimonial',
    '/why-choose-us',
    '/our-manifesto',
    '/press',
    '/brandkit',
    '/faq',
    '/gdpr',
    '/download',
    '/sitemap',
  ];

  const blogSlugs = new Set([
    ...blogContentProvider.getPublishedArticles().map((article) => article.slug),
    ...getMarkDownData('src/data/blogs').map((post) => post.slug),
  ]);
  const careers = getMarkDownData('src/data/career').filter((job) => {
    if (String(job.status).toLowerCase() !== 'open') return false;
    if (typeof job.expirationDate !== 'string') return true;
    const expirationDate = new Date(job.expirationDate);
    return Number.isNaN(expirationDate.getTime()) || expirationDate >= new Date();
  });

  const entries: SitemapEntry[] = [
    ...staticRoutes.map((route) => ({ url: `${BASE_URL}${route}` })),
    ...[...blogSlugs].map((slug) => ({ url: `${BASE_URL}/blog/${encodeURIComponent(slug)}` })),
    ...markdownRoutes('src/data/whitepaper', '/whitepaper').map((route) => ({ url: `${BASE_URL}${route}` })),
    ...careers.map((job) => ({ url: `${BASE_URL}/career/${encodeURIComponent(job.slug)}` })),
    ...markdownRoutes('src/data/team', '/team').map((route) => ({ url: `${BASE_URL}${route}` })),
    ...markdownRoutes('src/data/customer', '/customer').map((route) => ({ url: `${BASE_URL}${route}` })),
    ...markdownRoutes('src/data/services', '/services').map((route) => ({ url: `${BASE_URL}${route}` })),
    ...getAllCaseStudies().map((study) => ({
      url: `${BASE_URL}/case-study/${encodeURIComponent(study.slug)}`,
      lastModified: study.lastReviewed || study.publishedAt,
    })),
  ];

  const uniqueEntries = [...new Map(entries.map((entry) => [entry.url, entry])).values()];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueEntries
  .map(
    ({ url, lastModified }) => `  <url>
    <loc>${escapeXml(url)}</loc>${lastModified ? `
    <lastmod>${escapeXml(new Date(lastModified).toISOString().slice(0, 10))}</lastmod>` : ''}
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
