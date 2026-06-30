import SectionTitle from "../../components/SectionTitle/SectionTitle";
import openSource from "../../data/openSource";
import OpenSourceCard from "./OpenSourceCard";

const OpenSource = () => {
  return (
    <section
      id="opensource"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="05"
          title="Open Source"
          description="Contributing to open-source projects has helped me collaborate with developers worldwide, improve my engineering skills, and build software beyond the classroom."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {openSource.map((item) => (
            <OpenSourceCard
              key={item.title}
              item={item}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default OpenSource;