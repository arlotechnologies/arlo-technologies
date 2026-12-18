import BlogCard from '@/features/blog/components/BlogCard';
import { blogContentProvider } from '@/features/blog/services/blogContentProvider';
import LinkButton from '../ui/button/LinkButton';

export default function Blog() {
  const articles = blogContentProvider.filterArticles().slice(0, 3);
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24" aria-labelledby="journal-highlights">
      <div className="main-container">
        <div className="mb-10 space-y-3 text-center">
          <span className="badge badge-green">Journal</span>
          <h2 id="journal-highlights">Ideas from the Arlo Journal</h2>
          <p>Practical notes on engineering, product design, and automation.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => <BlogCard key={article.id} article={article} />)}
        </div>
        <div className="mt-10 text-center">
          <LinkButton href="/blog" className="btn btn-primary btn-md">Read the Arlo Journal</LinkButton>
        </div>
      </div>
    </section>
  );
}
