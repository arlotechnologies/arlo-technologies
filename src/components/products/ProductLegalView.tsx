import RevealAnimation from '@/components/animation/RevealAnimation';
import LegalPageLayout from '@/components/legal/LegalPageLayout';
import type { LegalDocKind, ProductLegalConfig } from '@/data/productLegalData';
import Link from 'next/link';

interface ProductLegalViewProps {
  product: ProductLegalConfig;
  kind: LegalDocKind;
}

const ProductLegalView = ({ product, kind }: ProductLegalViewProps) => {
  const baseHref = `/products/${product.slug}`;
  const navLinks = [
    { href: product.productHref, label: `${product.name} Overview` },
    { href: `${baseHref}/legal`, label: 'Legal Hub' },
    { href: `${baseHref}/privacy-policy`, label: 'Privacy Policy' },
    { href: `${baseHref}/terms`, label: 'Terms of Service' },
  ];

  if (kind === 'legal') {
    const toc = [
      { id: 'sec-directory', title: 'Product Legal Documents' },
      { id: 'sec-statutory', title: 'Statutory Corporate Disclosures' },
      { id: 'sec-grievance', title: 'Grievance Redressal Officer' },
    ];

    return (
      <LegalPageLayout
        title={`${product.name} Legal Hub`}
        badge={`${product.name} · Legal & Compliance`}
        description={product.legalHubSummary}
        effectiveDate={product.effectiveDate}
        lastUpdated={product.lastUpdated}
        toc={toc}>
        <div className="space-y-8">
          <div className="flex flex-wrap gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-stroke-3 dark:border-stroke-7 hover:border-primary-500 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors">
                {item.label}
              </Link>
            ))}
          </div>

          <RevealAnimation delay={0.1}>
            <section id="sec-directory" className="scroll-mt-28 space-y-4">
              <h2 className="text-heading-5 text-secondary dark:text-accent font-normal">
                {product.name} Legal Documents
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Link
                  href={`${baseHref}/privacy-policy`}
                  className="bg-background-2 dark:bg-background-7 border-stroke-3 dark:border-stroke-7 hover:border-primary-500 rounded-2xl border p-6 transition-colors">
                  <span className="badge badge-cyan mb-2 inline-block">DPDP Act 2023</span>
                  <h3 className="text-base font-semibold">{product.name} Privacy Policy</h3>
                  <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">
                    How {product.name} processes, secures, and retains user and application data.
                  </p>
                </Link>
                <Link
                  href={`${baseHref}/terms`}
                  className="bg-background-2 dark:bg-background-7 border-stroke-3 dark:border-stroke-7 hover:border-primary-500 rounded-2xl border p-6 transition-colors">
                  <span className="badge badge-primary mb-2 inline-block">IT Act 2000</span>
                  <h3 className="text-base font-semibold">{product.name} Terms of Service</h3>
                  <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">
                    Usage rules, acceptable use, intellectual property, and governing law for {product.name}.
                  </p>
                </Link>
              </div>
            </section>
          </RevealAnimation>

          <RevealAnimation delay={0.15}>
            <section id="sec-statutory" className="scroll-mt-28 space-y-3">
              <h2 className="text-heading-5 text-secondary dark:text-accent font-normal">
                Statutory Corporate Disclosures
              </h2>
              <p className="text-tagline-2 text-secondary/80 dark:text-accent/80 leading-relaxed">
                {product.name} ({product.category}) is developed and operated by <strong>Arlo Technologies</strong>,
                located at H No. 11, 13-746, Road No. 5, Dwarka Nagar, Kothapet, Hyderabad, Telangana 500102, India.
              </p>
              <p className="text-tagline-2 text-secondary/80 dark:text-accent/80 leading-relaxed">
                For company-wide policies, see the{' '}
                <Link href="/legal" className="text-primary-600 dark:text-primary-400 underline underline-offset-2">
                  Arlo Technologies Legal Hub
                </Link>
                ,{' '}
                <Link
                  href="/privacy-policy"
                  className="text-primary-600 dark:text-primary-400 underline underline-offset-2">
                  Corporate Privacy Policy
                </Link>
                , and{' '}
                <Link
                  href="/terms-conditions"
                  className="text-primary-600 dark:text-primary-400 underline underline-offset-2">
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </section>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <section id="sec-grievance" className="scroll-mt-28 space-y-3">
              <h2 className="text-heading-5 text-secondary dark:text-accent font-normal">
                Grievance Redressal Officer
              </h2>
              <p className="text-tagline-2 text-secondary/80 dark:text-accent/80 leading-relaxed">
                In accordance with the Information Technology Act, 2000 and the Digital Personal Data Protection Act,
                2023, grievances or privacy inquiries concerning {product.name} may be directed to:
              </p>
              <div className="bg-background-2 dark:bg-background-7 border-stroke-3 dark:border-stroke-7 rounded-2xl border p-5 text-sm">
                <p className="font-semibold">Arlo Technologies Compliance &amp; Legal Desk</p>
                <p className="text-secondary/75 dark:text-accent/75 mt-1">
                  Email: contact@arlotechnologies.in &bull; Phone: +91 9494900475
                </p>
                <p className="text-secondary/75 dark:text-accent/75 mt-1">
                  H No. 11, 13-746, Road No. 5, Dwarka Nagar, Kothapet, Hyderabad, Telangana 500102, India
                </p>
              </div>
            </section>
          </RevealAnimation>
        </div>
      </LegalPageLayout>
    );
  }

  const sections = kind === 'privacy-policy' ? product.privacySections : product.termsSections;
  const docTitle = kind === 'privacy-policy' ? `${product.name} Privacy Policy` : `${product.name} Terms of Service`;
  const badge =
    kind === 'privacy-policy' ? `${product.name} · Privacy Policy` : `${product.name} · Terms of Service`;
  const description =
    kind === 'privacy-policy'
      ? `How ${product.name} by Arlo Technologies collects, uses, stores, and protects personal and application data.`
      : `Terms of Service, acceptable use, and governing terms for ${product.name} by Arlo Technologies.`;

  return (
    <LegalPageLayout
      title={docTitle}
      badge={badge}
      description={description}
      effectiveDate={product.effectiveDate}
      lastUpdated={product.lastUpdated}
      toc={sections.map((s) => ({ id: s.id, title: s.title }))}>
      <div className="space-y-8">
        <div className="flex flex-wrap gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-stroke-3 dark:border-stroke-7 hover:border-primary-500 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors">
              {item.label}
            </Link>
          ))}
        </div>

        {sections.map((sec, idx) => (
          <RevealAnimation key={sec.id} delay={0.06 * Math.min(idx + 1, 6)}>
            <section id={sec.id} className="scroll-mt-28 space-y-3">
              <h2 className="text-heading-5 text-secondary dark:text-accent font-normal">{sec.title}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-tagline-2 text-secondary/80 dark:text-accent/80 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 pt-1">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex items-start gap-2.5">
                      <span className="bg-primary-600 mt-1.5 size-1.5 shrink-0 rounded-full" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </RevealAnimation>
        ))}
      </div>
    </LegalPageLayout>
  );
};

export default ProductLegalView;
