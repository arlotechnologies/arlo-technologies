import { productOverviews } from '@/data/productOverviews';
import Link from 'next/link';

const webProducts = [
  { ...productOverviews['samvad-messenger'], detail: 'Open Samvad in a browser. This link is not an Android or desktop installer.' },
  { ...productOverviews['sandesh-ai'], detail: 'Visit the public product site for current access options. Confirm channel support before connecting a business account.' },
];

export default function Content() {
  return (
    <section className="pb-16 lg:pb-20 xl:pb-28" aria-label="Published release destinations">
      <div className="main-container">
        <div className="mx-auto max-w-[760px] space-y-8">
          <section aria-labelledby="download-releases">
            <h2 id="download-releases" className="text-heading-5 mb-4">Downloadable releases and previews</h2>
            <div className="bg-background-3 dark:bg-background-6 rounded-xl p-5 sm:p-6">
              <h3 className="text-heading-6">ARES</h3>
              <p className="mt-2">ARES is Arlo’s voice assistant project. GitHub lists a Windows 11 release with an unsigned installer and separate Android previews. Read the release notes for your device before installing.</p>
              <a className="mt-4 inline-flex font-semibold underline underline-offset-4" href="https://github.com/arlotechnologies/ARES/releases">
                View ARES releases on GitHub
              </a>
            </div>
          </section>
          <section aria-labelledby="download-web">
            <h2 id="download-web" className="text-heading-5 mb-4">Open in a browser</h2>
            <ul className="space-y-4">
              {webProducts.map(({ name, website, action, detail }) => (
                <li key={name} className="bg-background-3 dark:bg-background-6 rounded-xl p-5 sm:p-6">
                  <h3 className="text-heading-6">{name}</h3>
                  <p className="mt-2">{detail}</p>
                  <a className="mt-4 inline-flex font-semibold underline underline-offset-4" href={website}>{action}</a>
                </li>
              ))}
            </ul>
          </section>
          <p>
            If a product has no release link here, <Link className="underline underline-offset-4" href="/products">check the product catalog</Link> for current access or <Link className="underline underline-offset-4" href="/contact-us#contact-form">ask Arlo</Link> rather than installing an unofficial copy.
          </p>
        </div>
      </div>
    </section>
  );
}
