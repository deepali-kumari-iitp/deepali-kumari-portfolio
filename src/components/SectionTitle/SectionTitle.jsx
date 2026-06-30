import { motion } from "framer-motion";

const SectionTitle = ({
  number,
  label,
  title,
  description,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="mb-20"
    >
      <span className="text-sm font-semibold uppercase tracking-[7px] text-violet-400">
        {number}
      </span>

      <h2 className="mt-4 text-5xl font-black leading-tight text-white md:text-6xl">
        {title}
      </h2>

      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
        {description}
      </p>

      <div className="mt-8 h-[2px] w-28 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500" />
    </motion.div>
  );
};

export default SectionTitle;