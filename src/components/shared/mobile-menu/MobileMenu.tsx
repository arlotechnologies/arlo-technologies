'use client';
import { useMobileMenuContext } from '@/context/MobileMenuContext';
import logoDark from '@public/images/shared/logo-dark.svg';
import mainLogo from '@public/images/shared/main-logo.svg';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import MenuCloseButton from './MenuCloseButton';
import MobileMenuItem from './MobileMenuItem';

export interface MobileMenuItem {
  id: string;
  label: string;
  href: string;
}

export interface MobileMenuGroup {
  id: string;
  title: string;
  submenu: MobileMenuItem[];
}

const MobileMenu = ({ menuData }: { menuData: MobileMenuGroup[] }) => {
  const { isOpen, closeMenu } = useMobileMenuContext();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[data-mobile-menu-close]')?.focus();
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    const desktopMedia = window.matchMedia('(min-width: 80rem)');
    const closeOnDesktop = () => { if (desktopMedia.matches) closeMenu(); };
    desktopMedia.addEventListener('change', closeOnDesktop);
    return () => desktopMedia.removeEventListener('change', closeOnDesktop);
  }, [closeMenu]);

  return (
    <dialog
      ref={dialogRef}
      id="mobile-primary-navigation"
      aria-label="Primary navigation"
      onCancel={(event) => { event.preventDefault(); closeMenu(); }}
      onClose={closeMenu}
      onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 backdrop:bg-black/40 sm:max-w-md dark:bg-background-8 xl:hidden">
      <nav aria-label="Mobile navigation links" className="flex h-full min-h-0 flex-col p-5 sm:p-8">
        <div className="flex items-center justify-between">
          <Link href="/" onClick={closeMenu} className="inline-flex items-center">
            <span className="sr-only">Arlo Technologies Home</span>
            <figure className="flex items-center h-8 w-auto">
              <Image
                src={mainLogo}
                alt=""
                className="block h-7 w-auto object-contain dark:hidden"
                priority
              />
              <Image
                src={logoDark}
                alt=""
                className="hidden h-7 w-auto object-contain dark:block"
                priority
              />
            </figure>
          </Link>
          {/* close btn  */}
          <MenuCloseButton />
        </div>

        {/* menu items list  */}
        <div data-lenis-prevent className="mt-6 min-h-0 flex-1 overflow-y-auto overscroll-y-contain pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="text-secondary dark:text-accent text-tagline-1 mb-2 block border-b border-stroke-4 pb-2 font-normal dark:border-stroke-6">
            Menu
          </p>
          <ul aria-label="Quick links" className="mb-4 flex flex-wrap gap-2">
            {[
              { href: '/products', label: 'Ecosystem' },
              { href: '/services', label: 'Technology Services' },
              { href: '/use-case', label: 'Use Cases' },
              { href: '/contact-us#contact-form', label: 'Discuss a workflow' },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center rounded-full border border-stroke-3 px-3 text-sm text-secondary hover:bg-background-2 dark:border-stroke-7 dark:text-accent dark:hover:bg-background-6">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2">
            {menuData.map((item) => (
              <MobileMenuItem key={item.id} id={item.id} title={item.title} hasSubmenu={item.submenu.length > 0}>
                {/* submenu items list  */}
                <ul>
                  {item?.submenu?.map((subItem) => (
                    <li key={subItem.id}>
                      <Link
                        href={subItem.href}
                        onClick={closeMenu}
                        className="text-tagline-1 text-secondary dark:text-accent ml-4 block py-2.5 text-left font-normal transition-all duration-200 [overflow-wrap:anywhere]">
                        {subItem.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </MobileMenuItem>
            ))}
          </ul>
        </div>
      </nav>
    </dialog>
  );
};

MobileMenu.displayName = 'MobileMenu';
export default MobileMenu;
