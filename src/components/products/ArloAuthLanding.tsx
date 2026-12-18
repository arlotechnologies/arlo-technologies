import EditorialArtwork from '@/components/shared/EditorialArtwork';
import Link from 'next/link';
import { ProductLegalBar } from './ProductLegalBar';
import { ArloAuthLogo } from './ProductLogos';

export default function ArloAuthLanding() {
  return (
    <>
      <section className="pt-[140px] pb-16 lg:pt-[180px]" aria-labelledby="arlo-auth-heading">
        <div className="main-container">
          <div className="mx-auto max-w-[800px] space-y-6 text-center">
            <div className="mx-auto flex justify-center" aria-hidden="true">
              <ArloAuthLogo className="size-16" />
            </div>
            <h1 id="arlo-auth-heading" className="text-heading-2 lg:text-heading-1">Arlo Auth</h1>
            <p className="text-tagline-1 text-secondary/75 dark:text-accent/75">
              Arlo Technologies&apos; authentication and identity project for modern web applications.
              Contact us to confirm current access, integration options, and onboarding.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact-us#contact-form" className="btn btn-md btn-primary">Ask about Arlo Auth</Link>
              <Link href="/products" className="btn btn-md btn-secondary">Browse products</Link>
            </div>
          </div>
        </div>
      </section>
      <EditorialArtwork kind="product" slug="arlo-auth" />
      <ProductLegalBar slug="arlo-auth" name="Arlo Auth" />
    </>
  );
}
