import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const Hero = () => {
  return (
    <section className="pt-[110px] pb-16 lg:pt-[150px] lg:pb-20 xl:pt-[180px] xl:pb-24 border-b border-stroke-3 dark:border-stroke-7">
      <div className="main-container">
        <div className="space-y-6 text-center max-w-[920px] mx-auto">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-cyan !normal-case">Technical guide library</span>
          </RevealAnimation>
          <div className="space-y-4">
            <RevealAnimation delay={0.2}>
              <h1 className="text-heading-3 sm:text-heading-2 md:text-heading-1 font-normal">
                Guides for better technical decisions
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="text-secondary/80 dark:text-accent/80 text-base sm:text-lg leading-relaxed max-w-[800px] mx-auto">
                Compare approaches to software architecture, workflow automation, AI, and product design. Each online guide gives you the tradeoffs to discuss and a practical first step to try.
              </p>
            </RevealAnimation>
          </div>
          <RevealAnimation delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <LinkButton
                href="#explore-whitepapers"
                className="btn btn-pair-left btn-md w-full sm:w-auto">
                Explore technical guides
              </LinkButton>
              <LinkButton
                href="/contact-us"
                className="btn btn-pair-right btn-md w-full sm:w-auto">
                Discuss a technical question
              </LinkButton>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

Hero.displayName = 'Hero';
export default Hero;
