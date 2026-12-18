'use client';
import {
  AboutIcon,
  CareerIcon,
  CaseStudyICon,
  ManifestoIcon,
  ServiceIcon,
  TeamIcon,
  UseCaseIcon,
  WhyChooseUsIcon,
} from '@/icons/menu-icon';
import { cn } from '@/utils/cn';
import { webBgAssets } from '@/data/webBgImages';
import Image from 'next/image';
import CompanyMenuItemLink from './CompanyMenuItemLink';

interface MenuItemProps {
  id: string;
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const leftColumnMenuItems: MenuItemProps[] = [
  {
    id: 'about-us',
    href: '/about',
    title: 'About Us',
    description: 'Learn how Arlo Technologies works',
    icon: <AboutIcon className="size-5" />,
  },
  {
    id: 'services',
    href: '/services',
    title: 'Services',
    description: 'Web development, product design, and automation',
    icon: <ServiceIcon className="size-5" />,
  },
  {
    id: 'our-team',
    href: '/team',
    title: 'Our Team',
    description: 'Meet the Arlo studio',
    icon: <TeamIcon className="size-5" />,
  },
  {
    id: 'career',
    href: '/career',
    title: 'Career',
    description: 'See current opportunities',
    icon: <CareerIcon />,
  },
  {
    id: 'our-manifesto',
    href: '/our-manifesto',
    title: 'Our Manifesto',
    description: 'Our core values and principles',
    icon: <ManifestoIcon />,
  },
  {
    id: 'why-choose-us',
    href: '/why-choose-us',
    title: 'Why Choose Us',
    description: 'Our unique selling points and competitive advantages',
    icon: <WhyChooseUsIcon />,
  },
];

const CompanyMenu = ({
  menuDropdownId,
  setMenuDropdownId,
}: {
  menuDropdownId: string | null;
  setMenuDropdownId: (id: string | null) => void;
}) => {
  return (
    <div>
      <div
        className={cn(
          '0.3 ease ease absolute top-full left-1/2 z-40 h-3 w-full max-w-[752px] -translate-x-1/2 bg-transparent transition-opacity duration-300',
          menuDropdownId === 'company-mega-menu' ? '!pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <div
        id="company-mega-menu"
        inert={menuDropdownId !== 'company-mega-menu'}
        data-lenis-prevent
        className={cn(
          'glass-dropdown ease absolute top-full left-1/2 z-50 mt-2 hidden w-full -translate-x-1/2 items-start gap-y-6 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-y-contain rounded-[24px] p-5 transition-all duration-300 md:w-[752px] md:gap-x-6 xl:flex',
          // when hover show the menu
          menuDropdownId === 'company-mega-menu'
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2.5 opacity-0',
        )}>
        {/* left column menu items */}
        <ul className="flex-1 space-y-1">
          {leftColumnMenuItems.map((item, index) => (
            <CompanyMenuItemLink
              setMenuDropdownId={setMenuDropdownId}
              key={item.id}
              href={item.href}
              title={item.title}
              description={item.description}
              icon={item.icon}
              showDivider={index !== leftColumnMenuItems.length - 1}
            />
          ))}
        </ul>

        {/* right column menu items */}
        <div className="flex-1 space-y-[15px]">
          <ul className="flex-1 space-y-1">
            <CompanyMenuItemLink
              setMenuDropdownId={setMenuDropdownId}
              href="/use-case"
              title="Use Cases"
              description="Web development, product design, and automation"
              icon={<UseCaseIcon />}
              showDivider={true}
            />

            <CompanyMenuItemLink
              setMenuDropdownId={setMenuDropdownId}
              href="/portfolio"
              title="Portfolio"
              description="Creative portfolio and engineering showcase"
              icon={<CaseStudyICon />}
              showDivider={true}
            />

            <CompanyMenuItemLink
              setMenuDropdownId={setMenuDropdownId}
              href="/case-study"
              title="Client Projects"
              description="Selected client websites and platforms"
              icon={<CaseStudyICon />}
              showDivider={false}
            />
          </ul>
          <figure className="relative min-h-[220px] w-full max-w-full overflow-hidden rounded-[14px]">
            <Image
              src={webBgAssets.futuristicPortrait}
              alt="What's New"
              fill
              unoptimized
              className="h-full w-full rounded-[14px] object-cover"
            />
          </figure>
        </div>
      </div>
    </div>
  );
};

CompanyMenu.displayName = 'CompanyMenu';
export default CompanyMenu;
