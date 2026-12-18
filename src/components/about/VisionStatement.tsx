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
          <h1>We’re building for work that doesn’t fit in one inbox.</h1>
        </RevealAnimation>
        <RevealAnimation delay={0.4}>
          <p>
            Arlo Technologies is a technology company based in Hyderabad, India. We’re building an agentic AI ecosystem that starts with customer conversations, requests, and follow-up. Our engineering services help teams connect the applications and data those workflows depend on.
          </p>
        </RevealAnimation>
        <RevealAnimation delay={0.45}>
          <div className="mt-5 space-y-2">
            <h2 className="text-heading-5">Make AI useful across everyday work.</h2>
            <p>We want products that handle routine steps across tools and give people the context and control to make the decisions that matter.</p>
          </div>
        </RevealAnimation>
      </div>
      <EditorialArtwork kind="section" slug="about" layout="inline" />
    </div>
  </section>
);

export default VisionStatement;
