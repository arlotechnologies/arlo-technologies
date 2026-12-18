import { clientProjects } from '../clientProjectsData';
import type { CaseStudyCategory } from './types';

export * from './types';

/**
 * Publication allow-list. Only existing portfolio screenshots and the observed
 * project scope are public. Concept studies are retained in source for review.
 */
export const allCaseStudies = clientProjects.map((project) => ({
  slug: project.id,
  title: project.name,
  seoTitle: `${project.name} | Client Project | Arlo Technologies`,
  metaDescription: project.description,
  categoryLabel: project.category,
  thumbnail: project.thumbnail,
  imageAlt: `${project.name} website screenshot`,
  liveUrl: project.websiteUrl.startsWith('https://') ? project.websiteUrl : undefined,
  publishedAt: undefined,
  lastReviewed: undefined,
}));

export type PublishedCaseStudy = (typeof allCaseStudies)[number];

export const caseStudyCategories: { key: 'all' | CaseStudyCategory; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'client-projects', label: 'Client Projects' },
];

export function getAllCaseStudies() {
  return allCaseStudies;
}

export function getCaseStudyBySlug(slug: string) {
  return allCaseStudies.find((study) => study.slug === slug);
}

export function getCaseStudiesByCategory(categoryKey: 'all' | CaseStudyCategory) {
  return categoryKey === 'all' || categoryKey === 'client-projects' ? allCaseStudies : [];
}
