import Link from 'next/link';

type Section = Readonly<{
  title: string;
  description: string;
  details?: readonly string[];
  link?: Readonly<{ href: string; label: string }>;
}>;

export default function ServiceEditorialPage({
  eyebrow,
  title,
  introduction,
  sectionsTitle,
  sections,
  processTitle,
  steps,
  ctaTitle,
  ctaDescription,
  ctaLabel,
}: {
  eyebrow: string;
  title: string;
  introduction: string;
  sectionsTitle: string;
  sections: readonly Section[];
  processTitle: string;
  steps: readonly string[];
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
}) {
  return (
    <main className="bg-background-1 dark:bg-background-6 min-h-screen">
      <div className="main-container space-y-14 pt-32 pb-20 lg:space-y-20 lg:pt-44 lg:pb-28">
        <header className="max-w-3xl space-y-5">
          <span className="badge badge-green">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="text-lg">{introduction}</p>
          <Link href="/contact-us#contact-form" className="btn btn-primary btn-md">{ctaLabel}</Link>
        </header>
        <section aria-labelledby="service-sections">
          <h2 id="service-sections">{sectionsTitle}</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {sections.map(({title: heading, description, details, link}) => (
              <article key={heading} className="space-y-4 rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
                <h3 className="text-xl font-semibold">{heading}</h3>
                <p>{description}</p>
                {details && <ul className="list-disc space-y-2 pl-5">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
                {link && <Link href={link.href} className="inline-block underline underline-offset-4">{link.label}</Link>}
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="service-steps" className="max-w-3xl space-y-5">
          <h2 id="service-steps">{processTitle}</h2>
          <ol className="list-decimal space-y-3 pl-5">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
        <section aria-labelledby="service-next-step" className="max-w-3xl space-y-4 rounded-2xl bg-background-3 p-6 sm:p-8 dark:bg-background-7">
          <h2 id="service-next-step" className="text-xl font-semibold">{ctaTitle}</h2>
          <p>{ctaDescription}</p>
          <Link href="/contact-us#contact-form" className="btn btn-primary btn-md">{ctaLabel}</Link>
        </section>
      </div>
    </main>
  );
}
