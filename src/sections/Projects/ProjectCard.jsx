import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project, reverse }) => {
  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: 80,
        },
        show: {
          opacity: 1,
          y: 0,
        },
      }}
      transition={{
        duration: 0.8,
      }}
      className={`grid items-center gap-16 lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image */}

      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.35 }}
        className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-3xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-sky-500/10 opacity-0 transition duration-500 group-hover:opacity-100" />

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full rounded-2xl object-cover transition duration-700 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/900x600/111827/ffffff?text=Project+Preview";
          }}
        />

        <div className="absolute left-8 top-8 rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white shadow-lg">
          Featured
        </div>
      </motion.div>

      {/* Content */}

      <div>
        <span className="text-sm uppercase tracking-[6px] text-violet-400">
          {project.category}
        </span>

        <h2 className="mt-4 text-5xl font-black text-white">
          {project.title}
        </h2>

        <p className="mt-8 text-lg leading-9 text-slate-400">
          {project.description}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300 transition-all duration-300 hover:border-violet-400 hover:bg-violet-500/20 hover:text-white"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-7 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.08]"
          >
            <FaGithub />
            GitHub
          </a>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 px-8 py-4 font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,.25)] transition-all duration-300 hover:scale-105"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;