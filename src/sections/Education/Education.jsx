import SectionTitle from "../../components/SectionTitle/SectionTitle";
import JourneyTimeline from "./JourneyTimeline";

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-28"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="02"
          title="My Journey"
          description="Every milestone has helped me grow as a developer, from learning the fundamentals to building real-world products, contributing to open source, and gaining practical experience."
        />

        <JourneyTimeline />

      </div>
    </section>
  );
};

export default Education;