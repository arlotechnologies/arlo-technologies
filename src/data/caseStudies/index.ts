import { editorialArtwork } from '@/data/editorialArtwork';
import { categoryA_clientProjects } from './categoryA_clientProjects';
import { categoryB_aiAgents } from './categoryB_aiAgents';
import { categoryC_aiProducts } from './categoryC_aiProducts';
import { categoryD_webDev } from './categoryD_webDev';
import { categoryE_uiUx } from './categoryE_uiUx';
import { categoryF_industrySolutions } from './categoryF_industrySolutions';
import { categoryG_nobleScientific } from './categoryG_nobleScientific';
import { CaseStudyCategory, ICaseStudyItem } from './types';

export * from './types';

// Map verified client project screenshots
const clientScreenshotMap: Record<string, string> = {
  'raveena-sarees': '/images/arlo-editorial/v1/client-raveena-sarees-1440.webp',
  'revengo': '/images/arlo-editorial/v1/client-revengo-1440.webp',
  'career-corner-india': '/images/arlo-editorial/v1/client-career-corner-india-1440.webp',
  'aeli-adops': '/images/arlo-editorial/v1/client-aeli-adops-1440.webp',
  'noble-scientific-solutions': '/images/arlo-editorial/v1/client-noble-scientific-solutions-1440.webp',
};

const rawCaseStudies: ICaseStudyItem[] = [
  ...categoryA_clientProjects, // 01 - 04
  ...categoryB_aiAgents, // 05 - 12
  ...categoryC_aiProducts, // 13 - 15
  ...categoryD_webDev, // 16 - 21
  ...categoryE_uiUx, // 22 - 26
  ...categoryF_industrySolutions, // 27 - 36
  ...categoryG_nobleScientific, // 37
];

const categoryArtwork: Partial<Record<CaseStudyCategory, { thumbnail: string; imageAlt: string }>> = {
  'ai-agents': { thumbnail: '/images/arlo-editorial/v1/case-ai-agents.webp', imageAlt: 'Concept illustration of connected agent routing modules' },
  'ai-products': { thumbnail: '/images/arlo-editorial/v1/case-ai-products.webp', imageAlt: 'Concept illustration of a precision gauge evaluating individual samples' },
  'web-dev': { thumbnail: '/images/arlo-editorial/v1/case-web-dev.webp', imageAlt: 'Concept illustration of web layout modules assembled on a rail' },
  'ui-ux': { thumbnail: '/images/arlo-editorial/v1/service-ui-ux.webp', imageAlt: 'Concept illustration of modular interface controls' },
  'industry-solutions': { thumbnail: '/images/arlo-editorial/v1/case-industry-solutions.webp', imageAlt: 'Concept illustration of an operations layout with linked routes' },
};

export const allCaseStudies: ICaseStudyItem[] = rawCaseStudies.map((study) => {
  const thumbnail = clientScreenshotMap[study.slug];
  if (thumbnail) return { ...study, thumbnail, imageAlt: `${study.title} website screenshot` };
  const art = editorialArtwork('case', study.slug);
  if (art) return { ...study, thumbnail: art.src, imageAlt: art.alt };
  return { ...study, ...categoryArtwork[study.categoryKey] };
});

export const caseStudyCategories: { key: 'all' | CaseStudyCategory; label: string }[] = [
  { key: 'all', label: 'All Studies' },
  { key: 'ai-agents', label: 'AI Agents & Automation' },
  { key: 'ai-products', label: 'AI Products & Advanced AI' },
  { key: 'web-dev', label: 'Web & Software Development' },
  { key: 'ui-ux', label: 'UI/UX & Digital Design' },
  { key: 'industry-solutions', label: 'Industry Solutions' },
  { key: 'client-projects', label: 'Client Projects' },
];

export function getAllCaseStudies(): ICaseStudyItem[] {
  return allCaseStudies;
}

export function getCaseStudyBySlug(slug: string): ICaseStudyItem | undefined {
  const normalizedSlug = slug.toLowerCase().trim();
  const directMatch = allCaseStudies.find((study) => study.slug.toLowerCase() === normalizedSlug);
  if (directMatch) {return directMatch;}

  // Fallback aliases for legacy links
  if (normalizedSlug === 'bright-path-customer-engagement-and-retention') {
    return allCaseStudies.find((s) => s.slug === 'customer-self-service-portal');
  }

  return undefined;
}

export function getCaseStudiesByCategory(categoryKey: 'all' | CaseStudyCategory): ICaseStudyItem[] {
  if (categoryKey === 'all') {
    return allCaseStudies;
  }
  return allCaseStudies.filter((study) => study.categoryKey === categoryKey);
}
