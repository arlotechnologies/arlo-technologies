import { officeLocation } from '@/data/officeLocation';
import RevealAnimation from '../animation/RevealAnimation';

const ContactMap = () => (
  <section
    id="office-location"
    aria-labelledby="office-location-title"
    className="scroll-mt-28 pb-20 md:pb-32 lg:pb-40">
    <div className="main-container">
      <div className="grid min-w-0 gap-8 rounded-3xl border border-stroke-3 bg-white p-4 sm:p-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:p-8 dark:border-stroke-7 dark:bg-background-6">
        <RevealAnimation delay={0.1}>
          <div className="min-w-0 space-y-4 px-2 py-3 lg:px-4">
            <span className="badge badge-green !normal-case">Hyderabad office</span>
            <h2 id="office-location-title" className="text-heading-4 sm:text-heading-3">Visit Arlo Technologies</h2>
            <p className="text-tagline-1">Search for <strong>{officeLocation.name}</strong> in Google Maps to find our Kothapet office.</p>
            <address className="text-tagline-2 leading-relaxed not-italic text-secondary/75 dark:text-accent/75">
              {officeLocation.address}
            </address>
            <div className="flex flex-wrap items-center gap-3">
              <a href={officeLocation.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary">
                Get directions
              </a>
              <a href={officeLocation.placeUrl} target="_blank" rel="noopener noreferrer" className="text-tagline-2 underline underline-offset-4">
                View on Google Maps
              </a>
            </div>
          </div>
        </RevealAnimation>
        <div className="relative min-w-0 overflow-hidden rounded-2xl border border-stroke-3 dark:border-stroke-7">
          <iframe
            src={officeLocation.embedUrl}
            title="Google Maps location for Arlo Technologies at Business Hub International, Kothapet"
            className="block h-[320px] w-full border-0 sm:h-[380px] lg:h-[440px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </div>
  </section>
);

export default ContactMap;
