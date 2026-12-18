export interface IClientProject {
  id: string;
  name: string;
  category: string;
  description: string;
  websiteUrl: string;
  thumbnail: string;
  fallbackThumbnail?: string;
  /** Natural width / height of the thumbnail; when set, cards show it uncropped. */
  thumbnailAspect?: number;
}

export const clientProjects: IClientProject[] = [
  {
    id: 'raveena-sarees',
    name: 'Raveena Sarees',
    category: 'Fashion & E-commerce',
    description: "An elegant digital storefront showcasing sarees and the brand's online shopping experience.",
    websiteUrl: 'https://www.raveenasarees.com/',
    thumbnail: '/images/arlo-editorial/v1/client-raveena-sarees-1440.webp',
    thumbnailAspect: 1819 / 865,
    fallbackThumbnail: '/images/ns-img-405.jpg',
  },
  {
    id: 'revengo',
    name: 'Revengo',
    category: 'Client Website',
    description: 'A digital experience designed to present the brand and its online presence.',
    websiteUrl: 'https://revengo.com/',
    thumbnail: '/images/arlo-editorial/v1/client-revengo-1440.webp',
    thumbnailAspect: 1804 / 872,
    fallbackThumbnail: '/images/ns-img-416.jpg',
  },
  {
    id: 'career-corner-india',
    name: 'Career Corner India',
    category: 'Education & Career Mentorship',
    description:
      'A platform connecting students and professionals with career guidance, educational mentorship, training, and job-related opportunities.',
    websiteUrl: 'https://careercornerindia.com/',
    thumbnail: '/images/arlo-editorial/v1/client-career-corner-india-1440.webp',
    thumbnailAspect: 1867 / 842,
    fallbackThumbnail: '/images/ns-img-413.jpg',
  },
  {
    id: 'aeli-adops',
    name: 'Aeli Adops',
    category: 'Digital Services',
    description: 'A client website project showcasing the brand through a dedicated digital presence.',
    websiteUrl: 'https://aeliadops.com/',
    thumbnail: '/images/arlo-editorial/v1/client-aeli-adops-1440.webp',
    thumbnailAspect: 1804 / 872,
    fallbackThumbnail: '/images/ns-img-411.jpg',
  },
  {
    id: 'noble-scientific-solutions',
    name: 'Noble Scientific Solutions',
    category: 'Scientific & Industrial Supplies',
    description:
      'A brand presence for a supplier of laboratory equipment, scientific instruments, robotic components, and industrial solutions with global shipping.',
    websiteUrl: '/case-study/noble-scientific-solutions',
    thumbnail: '/images/arlo-editorial/v1/client-noble-scientific-solutions-1440.webp',
    thumbnailAspect: 1804 / 872,
  },
];
