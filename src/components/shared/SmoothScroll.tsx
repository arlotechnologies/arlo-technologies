'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useRef, useState } from 'react';

function ScrollOnPathChange() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const lenis = useLenis();

  useEffect(() => {
    if (previousPathname.current !== pathname && !window.location.hash) {
      lenis?.scrollTo(0, { immediate: true });
    }
    previousPathname.current = pathname;
  }, [lenis, pathname]);

  return null;
}

export default function SmoothScrollProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [smoothWheel, setSmoothWheel] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setSmoothWheel(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  // Do not subscribe the shared shell to query parameters: it must still render on the server.
  return (
    <ReactLenis root options={{ duration: 1.1, smoothWheel }}>
      <ScrollOnPathChange />
      {children}
    </ReactLenis>
  );
}
