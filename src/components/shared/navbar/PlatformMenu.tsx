// crypto marketing platform menu
'use client';
import {
  AnalyticsIcon,
  BrandKitIcon,
  DownloadIcon,
  FeatureIcon,
  IntegrationIcon,
  PressIcon,
  ProcessICon,
  SecurityIcon,
  WhitePaperIcon,
} from '@/icons/menu-icon';
import { cn } from '@/utils/cn';
import { webBgAssets } from '@/data/webBgImages';
import Image from 'next/image';
import ButtonV2 from '../../ui/button/ButtonV2';
import PlatformMenuItemLink from './PlatformMenuItemLink';

export interface PlatformMenuItem {
  href: string;
  title: string;
  description: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const firstColumnItems: PlatformMenuItem[] = [
  {
    href: '/services',
    title: 'Technology Services',
    description: 'Plan and build agent workflows, integrations, and applications.',
    Icon: FeatureIcon,
  },
  {
    href: '/features',
    title: 'Features',
    description: 'Define the work your agent or application needs to do.',
    Icon: FeatureIcon,
  },
  {
    href: '/integration',
    title: 'Integrations',
    description: 'Plan how your tools and data should work together.',
    Icon: IntegrationIcon,
  },
  {
    href: '/process',
    title: 'Process',
    description: 'Start with one workflow and work toward a tested pilot.',
    Icon: ProcessICon,
  },
  {
    href: '/press',
    title: 'Press',
    description: 'Find company background and media contact details.',
    Icon: PressIcon,
  },
];

const secondColumnItems: PlatformMenuItem[] = [
  {
    href: '/analytics',
    title: 'Analytics',
    description: 'Choose measures that show whether a workflow improved.',
    Icon: AnalyticsIcon,
  },
  {
    href: '/security',
    title: 'Security',
    description: 'Define what agents can access and when people step in.',
    Icon: SecurityIcon,
  },
  {
    href: '/whitepaper',
    title: 'Whitepaper',
    description: 'Read Arlo’s engineering research and guides.',
    Icon: WhitePaperIcon,
  },
];

const thirdColumnItems: PlatformMenuItem[] = [
  {
    href: '/brandkit',
    title: 'Brandkit',
    description: 'Find Arlo’s official brand assets.',
    Icon: BrandKitIcon,
  },
  {
    href: '/download',
    title: 'Download',
    description: 'Find published releases and web apps.',
    Icon: DownloadIcon,
  },
];

// crypto marketing platform menu
const PlatformMenu = ({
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
          'absolute top-full left-1/2 z-40 h-3 w-full -translate-x-1/2 bg-transparent lg:w-[970px]',
          menuDropdownId === 'platform-mega-menu' ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <div
        id="platform-mega-menu"
        inert={menuDropdownId !== 'platform-mega-menu'}
        data-lenis-prevent
        className={cn(
          'glass-dropdown absolute top-full left-1/2 z-50 mt-2 hidden w-full -translate-x-1/2 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-y-contain rounded-[24px] p-6 transition-all duration-300 lg:w-[970px] xl:block',
          // when hover show the menu
          menuDropdownId === 'platform-mega-menu'
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2.5 opacity-0',
        )}>
        <div className="grid grid-cols-12 gap-x-8 gap-y-6">
          <div className="col-span-4 space-y-3">
            {firstColumnItems.map((item) => (
              <PlatformMenuItemLink key={item.href} {...item} setMenuDropdownId={setMenuDropdownId} />
            ))}
          </div>
          <div className="col-span-4">
            <div className="space-y-3">
              {secondColumnItems.map((item) => (
                <PlatformMenuItemLink key={item.href} {...item} setMenuDropdownId={setMenuDropdownId} />
              ))}
            </div>
            <div className="mt-7">
              <ButtonV2
                btnText="Build overview"
                btnClass="btn-xl !border-0 btn-primary-v2 group-hover/btn-v2:btn-secondary-v2 dark:group-hover/btn-v2:btn-v2-white"
                href="/signup"
              />
            </div>
          </div>
          <div className="col-span-4">
            <figure className="relative mb-2.5 h-[160px] w-full max-w-full overflow-hidden rounded-xl">
              <Image
                src={webBgAssets.futuristicPrism}
                alt="What's New"
                fill
                unoptimized
                className="h-full w-full rounded-xl object-cover"
              />
            </figure>
            <div className="space-y-3">
              {thirdColumnItems.map((item) => (
                <PlatformMenuItemLink key={item.href} {...item} setMenuDropdownId={setMenuDropdownId} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

PlatformMenu.displayName = 'PlatformMenu';
export default PlatformMenu;
