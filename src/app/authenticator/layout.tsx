import Link from 'next/link';
import type { ReactNode } from 'react';

export default function AuthenticatorLayout({ children }: { children: ReactNode }) {
  return (
    <main className="bg-background-3 dark:bg-background-7 min-h-screen px-5 pt-32 pb-20 md:pt-44">
      <div className="mx-auto max-w-5xl">
        <nav
          aria-label="Arlo Authenticator"
          className="text-secondary dark:text-accent flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-current/15 pb-5 text-sm font-medium [&_a:hover]:underline">
          <Link
            prefetch={false}
            className="mr-auto basis-full text-lg font-semibold sm:basis-auto"
            href="/authenticator">
            Arlo Authenticator
          </Link>
          <Link prefetch={false} href="/authenticator/privacy">
            Privacy Policy
          </Link>
          <Link prefetch={false} href="/authenticator/terms">
            Terms and Conditions
          </Link>
        </nav>
        {children}
        <aside className="text-secondary dark:text-accent mt-12 border-t border-current/15 pt-7">
          <h2 className="text-xl font-semibold">Contact Arlo Technologies</h2>
          <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            <a className="underline underline-offset-4" href="mailto:auth@arlotechnologies.in">
              App support · auth@arlotechnologies.in
            </a>
            <a className="underline underline-offset-4" href="mailto:contact@arlotechnologies.in">
              Privacy &amp; legal · contact@arlotechnologies.in
            </a>
          </div>
          <p className="mt-3 text-sm">
            Never send passwords, QR codes, sign-in codes, backups or recovery keys to support.
          </p>
        </aside>
      </div>
    </main>
  );
}
