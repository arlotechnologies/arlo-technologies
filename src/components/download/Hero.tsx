import RevealAnimation from '../animation/RevealAnimation';

const Hero = () => {
  return (
    <section className="xl:pt-[170px] pt-[140px] xl:pb-28 lg:pb-20 pb-16">
      <div className="main-container">
        <RevealAnimation delay={0.1} instant>
          <h1 className="text-center font-normal">Downloads and web apps</h1>
        </RevealAnimation>
        <p className="mx-auto mt-4 max-w-[640px] text-center">Choose a downloadable preview or open a product in your browser. Check release notes for device requirements and known limitations.</p>
      </div>
    </section>
  );
};
Hero.displayName = 'Hero';
export default Hero;
