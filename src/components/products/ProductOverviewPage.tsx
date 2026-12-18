import EditorialArtwork from '@/components/shared/EditorialArtwork';
import Link from 'next/link';
import { productOverviews } from '@/data/productOverviews';
import { ProductLegalBar } from './ProductLegalBar';

type OverviewKey = keyof typeof productOverviews;

export function ProductOverviewPage({ id }: { id: OverviewKey }) {
  const product = productOverviews[id];
  const url = 'website' in product ? product.website : undefined;

  return (
    <>
      <section className="pt-[140px] pb-12 lg:pt-[180px]" aria-labelledby="product-heading">
        <div className="main-container">
          <div className="mx-auto max-w-[800px] space-y-5 text-center">
            <span className="badge badge-primary">{product.category}</span>
            <h1 id="product-heading" className="text-heading-2 lg:text-heading-1">{product.name}</h1>
            <p className="text-heading-5">{product.headline}</p>
            <p className="text-tagline-1 text-secondary/75 dark:text-accent/75">{product.summary}</p>
            <div className="flex flex-wrap justify-center gap-4">
              {url ? (
                <a href={url} className="btn btn-md btn-primary">{product.action}</a>
              ) : (
                <Link href="/contact-us#contact-form" className="btn btn-md btn-primary">{product.action}</Link>
              )}
              <Link href="/products" className="btn btn-md btn-secondary">All products</Link>
            </div>
          </div>
        </div>
      </section>
      <EditorialArtwork kind="product" slug={id} />
      <section className="pb-14" aria-labelledby="product-fit">
        <div className="main-container">
          <div className="mx-auto max-w-[960px]">
            <h2 id="product-fit" className="text-heading-4">Who it’s for</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {product.audiences.map(([heading, description]) => (
                <article key={heading} className="rounded-2xl bg-background-3 p-6 dark:bg-background-6">
                  <h3 className="text-heading-6">{heading}</h3>
                  <p className="mt-2 text-secondary/75 dark:text-accent/75">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="pb-14" aria-labelledby="product-workflow">
        <div className="main-container">
          <div className="mx-auto max-w-[960px]">
            <h2 id="product-workflow" className="text-heading-4">A practical first workflow</h2>
            <ol className="mt-5 ml-6 grid list-decimal gap-5">
              {product.workflow.map(([heading, description]) => (
                <li key={heading} className="pl-2">
                  <h3 className="text-lg font-semibold">{heading}</h3>
                  <p className="mt-1 text-secondary/75 dark:text-accent/75">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="pb-14" aria-labelledby="product-availability">
        <div className="main-container">
          <div className="mx-auto max-w-[960px] rounded-2xl bg-background-3 p-6 dark:bg-background-6">
            <h2 id="product-availability" className="text-heading-5">Availability: {product.availability}</h2>
            <p className="mt-3">{product.access}</p>
            {id === 'samraksha' && <Link href="/sanraksha" className="mt-3 inline-block underline underline-offset-4">About Sanraksha Vault</Link>}
            {id === 'sanraksha' && <Link href="/sanraksha/privacy-policy" className="mt-3 inline-block underline underline-offset-4">Sanraksha Vault privacy policy</Link>}
          </div>
        </div>
      </section>
      {id !== 'sanraksha' && <ProductLegalBar slug={id} name={product.name} />}
    </>
  );
}
