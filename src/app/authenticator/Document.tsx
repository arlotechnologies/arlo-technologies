import type { ReactNode } from 'react';

export default function Document({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl py-10 [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-9 [&_h2]:scroll-mt-32 [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mt-4 [&_p]:leading-7">
      <p className="text-sm font-medium">Arlo Authenticator for Android · Arlo Technologies</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      {children}
    </article>
  );
}
