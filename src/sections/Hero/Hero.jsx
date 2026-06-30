import HeroContent from "./HeroContent";
import HeroWorkspace from "./HeroWorkspace";

const Hero = () => {
  return (
    <section
  id="home"
  className="relative flex min-h-screen items-center pt-32 pb-24"
>
  <div className="mx-auto grid w-[94%] max-w-[1500px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">

    <HeroContent />

    <HeroWorkspace />

  </div>
</section>
  );
};

export default Hero;