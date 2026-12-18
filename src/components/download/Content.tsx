import Link from 'next/link';

const destinations = [
  {
    name: 'ARES',
    description: 'Find published Windows and Android previews, supported platforms, and release notes on GitHub.',
    href: 'https://github.com/arlotechnologies/ARES/releases',
    action: 'View ARES releases',
  },
  {
    name: 'Samvad Messenger',
    description: 'Use Samvad Messenger in your browser. No installer is needed for the web app.',
    href: 'https://samvad-messenger.web.app/',
    action: 'Open Samvad Messenger',
  },
  {
    name: 'Sandesh AI',
    description: 'Open the published Sandesh AI web application.',
    href: 'https://www.sandeshai.online/',
    action: 'Open Sandesh AI',
  },
];

export default function Content() {
  return (
    <section className="pb-16 lg:pb-20 xl:pb-28" aria-label="Available release destinations">
      <div className="main-container">
        <ul className="mx-auto max-w-[760px] space-y-4">
          {destinations.map(({ name, description, href, action }) => (
            <li key={name} className="bg-background-3 dark:bg-background-6 rounded-xl p-5 sm:p-6">
              <h2 className="text-heading-6">{name}</h2>
              <p className="text-tagline-2 mt-2">{description}</p>
              <a className="mt-4 inline-flex font-semibold underline underline-offset-4" href={href}>
                {action}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          Looking for another product? <Link className="underline underline-offset-4" href="/products">Browse the product catalog</Link>.
        </p>
      </div>
    </section>
  );
}
