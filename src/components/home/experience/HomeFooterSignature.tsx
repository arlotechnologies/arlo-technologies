'use client';

import { usePathname } from 'next/navigation';
import { SignatureWordmark } from './ArloFinish';

export default function HomeFooterSignature() {
  return usePathname() === '/' ? (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 pb-8 text-sm text-[#d7e7ff]">
        <a className="underline underline-offset-4" href="mailto:contact@arlotechnologies.in">contact@arlotechnologies.in</a>
        <a className="underline underline-offset-4" href="tel:+919494900475">+91 94949 00475</a>
      </div>
      <SignatureWordmark />
    </>
  ) : null;
}
