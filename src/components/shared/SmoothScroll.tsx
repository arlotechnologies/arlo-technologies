'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useRef } from 'react';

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
  // Do not subscribe the shared shell to query parameters: it must still render on the server.
  return (
    <ReactLenis root options={{ duration: 1.1 }}>
      <ScrollOnPathChange />
      {children}
    </ReactLenis>
  );
}
