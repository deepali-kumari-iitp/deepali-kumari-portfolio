import SectionTitle from "../../components/SectionTitle/SectionTitle";
import AboutContent from "./AboutContent";
import AboutInfoCard from "./AboutInfoCard";

const About = () => {
  return (
    <section
      id="about"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="01"
          title="Know Who I Am"
          description="A glimpse into my passion for technology, product development, artificial intelligence, and the experiences that continue shaping me as a developer."
        />

        <div className="mt-20 grid gap-14 xl:grid-cols-2">

          <AboutInfoCard />

          <AboutContent />

        </div>

      </div>
    </section>
  );
};

export default About;