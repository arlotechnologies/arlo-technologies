import EditorialArtwork from '@/components/shared/EditorialArtwork';
import RevealAnimation from '../animation/RevealAnimation';

const VisionStatement = () => (
  <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
    <div className="main-container space-y-14 md:space-y-[70px]">
      <div className="mx-auto max-w-[780px] space-y-3 text-center">
        <RevealAnimation delay={0.2}>
          <span className="badge badge-cyan mb-5">About Arlo Technologies</span>
        </RevealAnimation>
        <RevealAnimation delay={0.3}>
          <h1>We design and build digital products.</h1>
        </RevealAnimation>
        <RevealAnimation delay={0.4}>
          <p>
            Based in Hyderabad, we work on websites, apps, and business software: from defining what to build
            to designing the interface and engineering the product.
          </p>
        </RevealAnimation>
      </div>
      <EditorialArtwork kind="section" slug="about" layout="inline" />
    </div>
  </section>
);

export default VisionStatement;
