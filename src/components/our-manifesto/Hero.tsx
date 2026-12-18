import RevealAnimation from '../animation/RevealAnimation';

const Hero = () => {
  return (
    <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-20 xl:pt-[180px] xl:pb-24">
      <div className="main-container">
        <div className="mx-auto max-w-[900px] text-center space-y-6">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-green-v2 mb-2 !normal-case">Our Manifesto</span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h1 className="font-normal text-heading-3 sm:text-heading-2 md:text-heading-1 leading-tight">
              Build AI that knows when to stop.
            </h1>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <div className="mx-auto max-w-[760px] space-y-4 text-lg text-secondary/80 dark:text-accent/80 leading-relaxed">
              <p>Give it a defined job. Use rules for predictable steps and AI where language or context needs interpretation. Ask for approval before consequential actions. Test what happens when information is missing or a tool fails. Give people a clear way to take over. Then decide whether there’s a good reason to give the system more responsibility.</p>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

Hero.displayName = 'Hero';
export default Hero;
