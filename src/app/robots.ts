import { DEFAULT_URL } from '@/utils/generateMetaData';
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${DEFAULT_URL}/sitemap.xml`,
  };
}
