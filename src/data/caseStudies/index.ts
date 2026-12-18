import { clientProjects } from '../clientProjectsData';
import { projectNarratives } from './projectNarratives';
import type { CaseStudyCategory } from './types';

export * from './types';

/**
 * Publication allow-list. Only existing portfolio artwork and the documented
 * project scope are public. Concept studies are retained in source for review.
 */
export const allCaseStudies = clientProjects.map((project) => ({
  slug: project.id,
  title: project.name,
  narrative: projectNarratives[project.id],
  seoTitle: `${project.name} | Case Study | Arlo Technologies`,
  metaDescription: projectNarratives[project.id].focus,
  categoryLabel: project.category,
  thumbnail: project.thumbnail,
  imageAlt: `${project.name} portfolio artwork`,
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
