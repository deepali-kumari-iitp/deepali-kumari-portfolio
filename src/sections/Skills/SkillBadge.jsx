import { motion } from "framer-motion";

const SkillBadge = ({ skill }) => {
  return (
    <motion.span
      whileHover={{
        scale: 1.08,
        y: -3,
      }}
      transition={{
        duration: 0.25,
      }}
      className="cursor-default rounded-full border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-sky-500/10 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-xl transition-all duration-300 hover:border-violet-400 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,.35)]"
    >
      {skill}
    </motion.span>
  );
};

export default SkillBadge;