import BlogArticleView from '@/features/blog/components/BlogArticleView';
import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const siteUrl = 'https://arlotechnologies.in';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogContentProvider.getPublishedArticles().map(({ slug }) => ({ slug }));
}

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = blogContentProvider.getArticleBySlug(slug);

  if (!article) {
    return {
      ...defaultMetadata,
      title: 'Article Not Found | The Arlo Journal',
      robots: { index: false, follow: false },
    };
  }

  const url = `${siteUrl}/blog/${article.slug}`;
  return {
    ...defaultMetadata,
    title: `${article.title} | The Arlo Journal`,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.authorName],
      images: [{ url: article.coverImage, alt: article.coverImageAlt }],
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = blogContentProvider.getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const organization = { '@type': 'Organization', name: 'Arlo Technologies', url: siteUrl };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: new URL(article.coverImage, siteUrl).href,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: organization,
    publisher: organization,
  };

  return (
    <main className="bg-background-1 dark:bg-background-7 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <BlogArticleView article={article} />
    </main>
  );
}
