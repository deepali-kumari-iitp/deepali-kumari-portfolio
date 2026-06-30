import { motion } from "framer-motion";

import SectionTitle from "../../components/SectionTitle/SectionTitle";
import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";


const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="03"
          title="Featured Projects"
          description="A selection of projects that showcase my experience in building modern web applications, AI-powered solutions, and responsive digital products focused on solving real-world problems."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.25,
              },
            },
          }}
          className="mt-20 space-y-40"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 !== 0}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;