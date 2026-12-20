'use client';

import { MobileMenuProvider } from '@/context/MobileMenuContext';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import { cn } from '@/utils/cn';
import logoDark from '@public/images/shared/logo-dark.svg';
import mainLogo from '@public/images/shared/main-logo.svg';
import Image from 'next/image';
import Link from 'next/link';
import LinkButton from '@/components/ui/button/LinkButton';
import { useRef, useState } from 'react';
import ThemeToggle from '../ThemeToggle';
import MobileMenu from '../mobile-menu/MobileMenu';
import MobileMenuButton from '../mobile-menu/MobileMenuButton';
import CompanyMenu from './CompanyMenu';
import PlanAndSupportMenu from './PlanAndSupportMenu';
import PlatformMenu from './PlatformMenu';
import ResourcesMenu from './ResourcesMenu';
import { mobileMenuData } from './data';

const dropdownNavItems = [
  { label: 'Technology Services', dataMenu: 'platform-mega-menu', MenuComponent: PlatformMenu },
  { label: 'Research', dataMenu: 'resources-dropdown-menu', MenuComponent: ResourcesMenu },
  { label: 'Company', dataMenu: 'company-mega-menu', MenuComponent: CompanyMenu },
  { label: 'Plans & Support', dataMenu: 'plan-and-support-mega-menu', MenuComponent: PlanAndSupportMenu },
];

const Navbar = () => {
  const [menuDropdownId, setMenuDropdownId] = useState<string | null>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  const { isScrolled } = useNavbarScroll(100);

  const handleMenuHover = (dropdownId?: string | null) => {
    setMenuDropdownId(dropdownId || null);
  };

  return (
    <MobileMenuProvider>
      <header
        data-arlo-header
        data-scrolled={isScrolled}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse' && !desktopNavRef.current?.contains(document.activeElement)) {
            handleMenuHover(null);
          }
        }}
        className={cn(
          'fixed left-1/2 z-50 mx-auto w-[calc(100%-1.5rem)] -translate-x-1/2 transition-all duration-300 ease-out sm:w-full sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] lp:max-w-[1290px]',
          isScrolled ? 'top-2 sm:top-3' : 'top-4 sm:top-5',
        )}>
        <div
          className={cn(
            'glass-header header-reveal mx-auto flex items-center justify-between rounded-full bg-white dark:bg-background-6 border border-stroke-3 dark:border-stroke-7 px-3 py-2 xl:py-1.5 shadow-sm transition-all duration-300',
            isScrolled && 'shadow-md border-stroke-3/90 dark:border-stroke-7/90',
          )}>
          <div className="flex items-center justify-center">
            <Link prefetch={false} href="/" className="group/logo inline-flex items-center py-1 pl-1 pr-2 transition-all duration-300">
              <span className="sr-only">Arlo Technologies Home</span>
              {/* Original Brand Logo Lockup with Authentic Wordmark */}
              <figure className="flex items-center h-8 sm:h-9 w-auto">
                <Image
                  src={mainLogo}
                  data-arlo-logo="on-light"
                  alt=""
                  className="block h-7 sm:h-8 w-auto object-contain dark:hidden"

                />
                <Image
                  src={logoDark}
                  data-arlo-logo="on-dark"
                  alt=""
                  className="hidden h-7 sm:h-8 w-auto object-contain dark:block"

                />
              </figure>
            </Link>
          </div>
          <nav
            ref={desktopNavRef}
            aria-label="Primary navigation"
            className="hidden items-center xl:flex"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {setMenuDropdownId(null);}
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Escape' || !menuDropdownId) {return;}
              event.preventDefault();
              const trigger = document.getElementById(`trigger-${menuDropdownId}`);
              setMenuDropdownId(null);
              trigger?.focus();
            }}>
            <ul className="flex items-center">
              <li
                className="relative cursor-pointer py-2.5"
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') {setMenuDropdownId(null);}
                }}>
                <Link
                  prefetch={false}
                  href="/products"
                  className="hover:bg-background-2 dark:hover:bg-white/10 hover:shadow-xs text-tagline-1 text-secondary/80 hover:text-secondary dark:text-accent/80 dark:hover:text-white flex items-center gap-1 rounded-full border border-transparent px-2.5 2xl:px-3.5 py-1.5 font-normal transition-all duration-300">
                  <span>Ecosystem</span>
                </Link>
              </li>
              <li
                className="relative cursor-pointer py-2.5"
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') {setMenuDropdownId(null);}
                }}>
                <Link
                  prefetch={false}
                  href="/use-case"
                  className="hover:bg-background-2 dark:hover:bg-white/10 hover:shadow-xs text-tagline-1 text-secondary/80 hover:text-secondary dark:text-accent/80 dark:hover:text-white flex items-center gap-1 rounded-full border border-transparent px-2.5 2xl:px-3.5 py-1.5 font-normal transition-all duration-300">
                  <span>Use Cases</span>
                </Link>
              </li>
              {dropdownNavItems.map(({ label, dataMenu, MenuComponent }) => (
                <li
                  key={label}
                  className="group cursor-pointer py-2.5"
                  data-menu={dataMenu}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') {handleMenuHover(dataMenu);}
                  }}>
                  <button
                    type="button"
                    id={`trigger-${dataMenu}`}
                    aria-expanded={menuDropdownId === dataMenu}
                    aria-controls={dataMenu}
                    onClick={(event) => {
                      // Hover already opens the mouse disclosure. Touch and keyboard activate by click.
                      const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
                      setMenuDropdownId((current) => current === dataMenu && (!hasMouse || event.detail === 0) ? null : dataMenu);
                    }}
                    className="hover:bg-background-2 dark:hover:bg-white/10 hover:shadow-xs text-tagline-1 text-secondary/80 hover:text-secondary dark:text-accent/80 dark:hover:text-white flex cursor-pointer items-center gap-1 rounded-full border border-transparent px-2.5 2xl:px-3.5 py-1.5 font-normal transition-all duration-300">
                    <span>{label}</span>
                    <span className="block origin-center translate-y-px transition-all duration-300 group-hover:rotate-180">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    </span>
                  </button>
                  {menuDropdownId === dataMenu && (
                    <MenuComponent menuDropdownId={menuDropdownId} setMenuDropdownId={setMenuDropdownId} />
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <div className="hidden xl:block">
              <LinkButton
                href="/contact-us#contact-form"
                className="btn btn-md btn-primary shadow-sm hover:shadow-md transition-all">
                Discuss a workflow
              </LinkButton>
            </div>
            <MobileMenuButton />
          </div>
        </div>
        {/* mobile menu component */}
      </header>
      <MobileMenu menuData={mobileMenuData} />
    </MobileMenuProvider>
  );
};

Navbar.displayName = 'Navbar';
export default Navbar;
