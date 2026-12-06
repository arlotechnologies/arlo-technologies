import { FooterOneData } from '@/interface';
import { MobileMenuItem } from '../mobile-menu/MobileMenu';

export interface MobileMenuGroup {
  id: string;
  title: string;
  submenu: MobileMenuItem[];
}

export const mobileMenuData: MobileMenuGroup[] = [
  {
    id: 'company',
    title: 'Company',
    submenu: [
      { id: 'about-us', label: 'About Us', href: '/about' },
      { id: 'services', label: 'Services', href: '/services' },
      { id: 'team', label: 'Our Team', href: '/team' },
      { id: 'career', label: 'Career', href: '/career' },
      { id: 'our-manifesto', label: 'Our Manifesto', href: '/our-manifesto' },
      { id: 'why-choose-us', label: 'Why Choose Us', href: '/why-choose-us' },
      { id: 'customers', label: 'Customers', href: '/customer' },
      { id: 'use-cases', label: 'Use Cases', href: '/use-case' },
      { id: 'all-projects', label: 'All Projects', href: '/projects' },
      { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
      { id: 'case-studies', label: 'Case Studies', href: '/case-study' },
      { id: 'testimonials', label: 'Testimonials', href: '/testimonial' },
    ],
  },

  {
    id: 'platform',
    title: 'Platform',
    submenu: [
      { id: 'products', label: 'All Products', href: '/products' },
      { id: 'arlo-auth', label: 'Arlo Auth', href: '/products/arlo-auth' },
      { id: 'samvad-messenger', label: 'Samvad Messenger', href: '/products/samvad-messenger' },
      { id: 'samraksha', label: 'Samraksha', href: '/products/samraksha' },
      { id: 'sandesh-ai', label: 'Sandesh AI', href: '/products/sandesh-ai' },
      { id: 'sampark-ai', label: 'Sampark AI', href: '/products/sampark-ai' },
      { id: 'sanraksha', label: 'Sanraksha Vault', href: '/sanraksha' },
      { id: 'features', label: 'Features', href: '/features' },
      { id: 'integrations', label: 'Integrations', href: '/integration' },
      { id: 'process', label: 'Process', href: '/process' },
      { id: 'analytics', label: 'Analytics', href: '/analytics' },
      { id: 'security', label: 'Security', href: '/security' },
      { id: 'whitepaper', label: 'Whitepaper', href: '/whitepaper' },
      { id: 'build-overview', label: 'Build overview', href: '/signup' },
      { id: 'brandkit', label: 'Brandkit', href: '/brandkit' },
      { id: 'download', label: 'Download', href: '/download' },
    ],
  },

  {
    id: 'resources',
    title: 'Resources',
    submenu: [
      { id: 'blog', label: 'Blog', href: '/blog' },
      { id: 'tutorial', label: 'Tutorial', href: '/tutorial' },
      { id: 'faq', label: 'FAQ', href: '/faq' },
      { id: 'glossary', label: 'Glossary', href: '/glossary' },
    ],
  },

  {
    id: 'plans-support',
    title: 'Plans & Support',
    submenu: [
      { id: 'pricing', label: 'Pricing', href: '/pricing' },
      { id: 'login', label: 'Login', href: '/login' },
      { id: 'create-account', label: 'Create Account', href: '/signup' },
      { id: 'referral-program', label: 'Referral Program', href: '/referral-program' },
      { id: 'affiliate', label: 'Affiliate', href: '/affiliates' },
      { id: 'affiliate-policy', label: 'Affiliate Policy', href: '/affiliate-policy' },
      { id: 'terms-conditions', label: 'Terms & Conditions', href: '/terms-conditions' },
      { id: 'privacy-policy', label: 'Privacy Policy', href: '/privacy-policy' },
      { id: 'refund-policy', label: 'Refund Policy', href: '/refund-policy' },
      { id: 'gdpr', label: 'GDPR', href: '/gdpr' },
      { id: 'legal', label: 'Legal', href: '/legal' },
    ],
  },
];

export const footerData: FooterOneData[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Process', href: '/process' },
      { label: 'Careers', href: '/career' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Selected Work', href: '/case-study' },
      { label: 'Success Stories', href: '/success-stories' },
      { label: 'Contact Us', href: '/contact-us' },
    ],
  },
  {
    title: 'Products & Solutions',
    links: [
      { label: 'All Products', href: '/products' },
      { label: 'Arlo Auth', href: '/products/arlo-auth' },
      { label: 'Samvad Messenger', href: '/products/samvad-messenger' },
      { label: 'Samraksha', href: '/products/samraksha' },
      { label: 'Sandesh AI', href: '/products/sandesh-ai' },
      { label: 'Sampark AI', href: '/products/sampark-ai' },
      { label: 'Sanraksha Vault', href: '/sanraksha' },
      { label: 'Features', href: '/features' },
      { label: 'Our Services', href: '/services' },
      { label: 'Integrations', href: '/integration' },
      { label: 'Use Cases', href: '/use-case' },
      { label: 'Analytics', href: '/analytics' },
    ],
  },
  {
    title: 'Explore & Learn',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Tutorials', href: '/tutorial' },
      { label: 'Productivity Glossary', href: '/glossary' },
      { label: 'Whitepapers', href: '/whitepaper' },
      { label: 'Case Studies', href: '/case-study' },
    ],
  },
  {
    title: 'Support & Partners',
    links: [
      { label: 'Support Center', href: '/support' },
      { label: 'Documentation', href: '/documentation' },
      { label: 'Referral Program', href: '/referral-program' },
      { label: 'Affiliate Program', href: '/affiliates' },
      { label: 'Affiliate Policy', href: '/affiliate-policy' },
    ],
  },
  {
    title: 'Legal & Trust',
    links: [
      { label: 'Security', href: '/security' },
      { label: 'Terms & Conditions', href: '/terms-conditions' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Sanraksha Privacy Policy', href: '/sanraksha/privacy-policy' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Legal Hub', href: '/legal' },
    ],
  },
];
