import { editorialArtwork, isLegacyBlogDirectory } from '@/data/editorialArtwork';
import fs from 'fs';
import matter from 'gray-matter';

const getMarkDownContent = (folder: string, slug: string) => {
  const file = `${folder}${slug}.md`;
  const content = fs.readFileSync(file, 'utf8');
  const matterResult = matter(content);
  const art = isLegacyBlogDirectory(folder) ? editorialArtwork('blog', slug) : undefined;
  if (art) Object.assign(matterResult.data, { thumbnail: art.src, thumbnailAlt: art.alt });
  return matterResult;
};

export default getMarkDownContent;
