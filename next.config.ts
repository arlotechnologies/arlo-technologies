import type { NextConfig } from 'next';
import { agencyServices, retiredServiceSlugs } from './src/data/agencyServices';

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
    resolveAlias: {
      '@': './src',
      '@public': './public',
    },
  },
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  experimental: {
    // MilesWeb exposes the host CPU count, but this application has two vCPUs.
    cpus: 2,
    imgOptConcurrency: 1,
    optimizePackageImports: ['framer-motion', 'gsap', 'react-markdown'],
  },
  async redirects() {
    return [
      { source: '/hero', destination: '/', permanent: true },
      { source: '/changelog', destination: '/blog', permanent: true },
      { source: '/projects', destination: '/case-study', permanent: true },
      { source: '/customer', destination: '/case-study', permanent: true },
      { source: '/success-stories', destination: '/case-study', permanent: true },
      { source: '/testimonial', destination: '/portfolio', permanent: true },
      ...agencyServices.map(({ slug }) => ({
        source: `/our-services/${slug}`, destination: `/services/${slug}`, permanent: true,
      })),
      ...retiredServiceSlugs.flatMap((slug) => [
        { source: `/services/${slug}`, destination: '/services', permanent: true },
        { source: `/our-services/${slug}`, destination: '/services', permanent: true },
      ]),
    ];
  },
  async headers() {
    const immutable = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' },
        ],
      },
      { source: '/images/:path*', headers: immutable },
      { source: '/fonts/:path*', headers: immutable },
      { source: '/videos/:path*', headers: immutable },
    ];
  },
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 31536000,
    qualities: [25, 50, 75, 90, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.r2.cloudflarestorage.com',
      },
      {
        protocol: 'https',
        hostname: '**.r2.dev',
      },
      {
        protocol: 'https',
        hostname: '**.arlotechnologies.com',
      },
      {
        protocol: 'https',
        hostname: '**.arlotechnologies.in',
      },
    ],
  },
};

export default nextConfig;
