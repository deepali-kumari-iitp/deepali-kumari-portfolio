import SectionTitle from "../../components/SectionTitle/SectionTitle";
import skills from "../../data/skills";
import SkillCategory from "./SkillCategory";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="04"
          title="Tech Stack"
          description="I enjoy building modern web applications, AI-powered solutions, and scalable digital products using technologies that help me create fast, responsive, and impactful user experiences."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill) => (
            <SkillCategory
              key={skill.category}
              category={skill.category}
              items={skill.items}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;