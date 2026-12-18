import Link from 'next/link';

const productGuides = [
  { title: 'Arlo Auth', href: '/products/arlo-auth', description: 'Start here for the product overview and account-related information.' },
  { title: 'Samvad Messenger', href: '/products/samvad-messenger', description: 'Check the product page for the current messaging experience and access options.' },
  { title: 'Samraksha', href: '/products/samraksha', description: 'Review the vault overview and read its data and privacy information before storing documents.' },
  { title: 'Sandesh AI', href: '/products/sandesh-ai', description: 'Read how the product approaches unified messaging and where to learn more.' },
  { title: 'Sampark AI', href: '/products/sampark-ai', description: 'Read about the WhatsApp automation features and follow the product page for access details.' },
];

const DocsContent = () => (
  <section className="pt-32 pb-16 sm:pt-36 xl:pt-[180px]">
    <div className="main-container space-y-12">
      <header className="mx-auto max-w-3xl space-y-4 text-center">
        <span className="badge badge-green">Help and documentation</span>
        <h1>How to get started with Arlo</h1>
        <p>Find the right page for your product, resolve an account issue, or send our team the details needed to help.</p>
      </header>

      <section className="space-y-5" aria-labelledby="documentation-products">
        <h2 id="documentation-products" className="text-heading-4">Find your product</h2>
        <p>Arlo products have separate pages. Start with the product you use instead of assuming every feature is available through one account.</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {productGuides.map((product) => (
            <li key={product.href} className="rounded-2xl border border-stroke-1 bg-white p-6 dark:border-stroke-7 dark:bg-background-6">
              <h3 className="text-heading-6">
                <Link href={product.href} className="underline decoration-primary-500 underline-offset-4">{product.title}</Link>
              </h3>
              <p className="mt-2">{product.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6 md:grid-cols-2" aria-label="Help with your account or order">
        <div className="space-y-4 rounded-2xl border border-stroke-1 p-6 dark:border-stroke-7">
          <h2 className="text-heading-5">Sign in to your Arlo account</h2>
          <ol className="list-decimal space-y-3 pl-5">
            <li>Open <Link className="underline underline-offset-4" href="/login">Arlo sign-in</Link> and use the email or sign-in method you originally registered with.</li>
            <li>If sign-in succeeds but you are returned to the wrong page, note the page address and what happened. Do not share a password, one-time code, or reset link.</li>
            <li>If you need a new account, use the <Link className="underline underline-offset-4" href="/signup">registration page</Link>. For an existing account issue, contact support rather than creating a duplicate.</li>
          </ol>
        </div>
        <div className="space-y-4 rounded-2xl border border-stroke-1 p-6 dark:border-stroke-7">
          <h2 className="text-heading-5">Ask about a project, invoice, or plan</h2>
          <p>For a service enquiry, include what you need, who will use it, and any timeline or system you need to work with. For an invoice question, include your order or invoice reference without sharing financial details.</p>
          <p><Link className="underline underline-offset-4" href="/pricing">View pricing information</Link> or <Link className="underline underline-offset-4" href="/contact-us">contact the project team</Link>.</p>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="report-a-problem">
        <h2 id="report-a-problem" className="text-heading-4">Report a problem</h2>
        <p>Tell us which product or page you were using, what you tried, what you expected, and what actually happened. If useful, include your browser or app version and an approximate time. Remove sensitive information from screenshots before sharing them.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/support" className="btn btn-primary btn-md">Open support</Link>
          <Link href="/faq" className="btn btn-secondary btn-md">Read common questions</Link>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="documentation-learn">
        <h2 id="documentation-learn" className="text-heading-4">Learn before you build</h2>
        <p>Use the <Link className="underline underline-offset-4" href="/tutorial">practical engineering guides</Link> for implementation concepts, the <Link className="underline underline-offset-4" href="/whitepaper">technical guide library</Link> for design decisions, and the <Link className="underline underline-offset-4" href="/glossary">glossary</Link> to look up unfamiliar terms.</p>
      </section>
    </div>
  </section>
);

export default DocsContent;
