import BlogIndexView from '@/features/blog/components/BlogIndexView';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Research & Engineering Notes | Arlo Technologies',
  'Read practical notes on AI agents, connected workflows, application architecture, and building software people can run.',
  '/blog',
);

const page = () => {
  return <BlogIndexView />;
};

export default page;
