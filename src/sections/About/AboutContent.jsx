import { motion } from "framer-motion";

const skills = [
  "Full Stack",
  "React",
  "Node.js",
  "Artificial Intelligence",
  "Open Source",
  "Hackathons",
];

const AboutContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="flex h-full flex-col justify-center pl-2 xl:pl-8"
    >
      {/* Heading */}

      <span className="mb-4 text-sm font-semibold uppercase tracking-[6px] text-violet-400">
        My Journey
      </span>

      <h2 className="max-w-xl text-5xl font-bold leading-tight text-white">
        Code With Purpose.
        <br />
        <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
          Build With Impact.
        </span>
      </h2>

      {/* Description */}

      <div className="mt-10 max-w-2xl space-y-7 text-[17px] leading-9 text-slate-300">
        <p>
          I am a{" "}
          <span className="font-semibold text-white">
            Computer Science & Data Analytics
          </span>{" "}
          undergraduate at the{" "}
          <span className="font-semibold text-violet-300">
            Indian Institute of Technology Patna
          </span>
          . I enjoy transforming ideas into modern, scalable, and
          user-friendly digital products through clean architecture and
          thoughtful design.
        </p>

        <p>
          My interests revolve around{" "}
          <span className="font-semibold text-sky-300">
            Full Stack Development, Artificial Intelligence, and Open Source
          </span>
          . I love exploring modern technologies, building AI-powered
          applications, and crafting intuitive user experiences that solve
          real-world problems.
        </p>

        <p>
          Beyond academics, I actively participate in hackathons,
          internships, and open-source programs to strengthen my engineering
          skills, collaborate with developers worldwide, and gain practical
          software development experience.
        </p>

        <p>
          I believe that continuous learning, writing clean and scalable
          code, and building products with meaningful impact are the
          foundations of becoming a better developer every day.
        </p>
      </div>

      {/* Tech Pills */}

      <div className="mt-10 flex flex-wrap gap-4">
        {skills.map((skill) => (
          <motion.span
            key={skill}
            whileHover={{
              y: -4,
              scale: 1.05,
            }}
            transition={{
              duration: 0.25,
            }}
            className="cursor-default rounded-full border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-sky-500/10 px-5 py-2.5 text-sm font-medium text-violet-300 backdrop-blur-xl transition-all duration-300 hover:border-violet-400 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,.35)]"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default AboutContent;