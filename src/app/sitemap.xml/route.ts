import { agencyServices } from '@/data/agencyServices';
import { getAllCaseStudies } from '@/data/caseStudies';
import { PRODUCT_SLUGS } from '@/data/productLegalData';
import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import { getOpenCareerPositions } from '@/utils/careerOpenings';
import { DEFAULT_URL } from '@/utils/generateMetaData';
import getMarkDownData from '@/utils/getMarkDownData';

export const dynamic = 'force-dynamic';

type SitemapEntry = { path: string; lastModified?: string };

const publicPages = [
  '/', '/about', '/portfolio', '/process', '/career', '/services', '/features', '/integration',
  '/use-case', '/analytics', '/case-study', '/blog', '/tutorial', '/glossary', '/whitepaper',
  '/support', '/documentation', '/referral-program', '/affiliates', '/affiliate-policy',
  '/security', '/terms-conditions', '/privacy-policy', '/refund-policy', '/pricing', '/legal',
  '/authenticator', '/authenticator/privacy', '/authenticator/terms',
  '/products', '/products/arlo-auth', '/products/samvad-messenger', '/products/samraksha',
  '/products/sandesh-ai', '/products/sampark-ai', '/sanraksha', '/sanraksha/privacy-policy',
  '/contact-us', '/team', '/why-choose-us', '/our-manifesto', '/press', '/brandkit', '/faq',
  '/gdpr', '/download', '/sitemap',
];

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function safeDate(value?: string) {
  if (!value) { return ''; }
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : '';
}

export async function GET() {
  const entries: SitemapEntry[] = [
    ...publicPages.map((path) => ({ path })),
    ...agencyServices.map(({ slug }) => ({ path: `/services/${slug}` })),
    ...PRODUCT_SLUGS.flatMap((slug) => ['legal', 'privacy-policy', 'terms'].map((type) => ({ path: `/products/${slug}/${type}` }))),
    ...blogContentProvider.getPublishedArticles().map((article) => ({
      path: `/blog/${encodeURIComponent(article.slug)}`,
      lastModified: article.updatedAt || article.publishedAt,
    })),
    ...getMarkDownData('src/data/whitepaper').map(({ slug }) => ({ path: `/whitepaper/${encodeURIComponent(slug)}` })),
    ...getOpenCareerPositions().map(({ slug }) => ({ path: `/career/${encodeURIComponent(slug)}` })),
    ...getAllCaseStudies().map((study) => ({
      path: `/case-study/${encodeURIComponent(study.slug)}`,
      lastModified: study.lastReviewed || study.publishedAt,
    })),
  ];

  const uniqueEntries = [...new Map(entries.map((entry) => [entry.path, entry])).values()];
  const urls = uniqueEntries.map(({ path, lastModified }) => {
    const day = safeDate(lastModified);
    return `  <url>\n    <loc>${escapeXml(new URL(path, DEFAULT_URL).href)}</loc>${day ? `\n    <lastmod>${day}</lastmod>` : ''}\n  </url>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
}
