import { motion } from "framer-motion";

const GithubCard = ({ title, value }) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl transition-all duration-300 hover:border-violet-400/30 hover:shadow-[0_0_35px_rgba(139,92,246,.2)]"
    >
      <p className="text-sm uppercase tracking-[5px] text-slate-400">
        {title}
      </p>

      <h2 className="mt-5 text-4xl font-black text-white">
        {value}
      </h2>
    </motion.div>
  );
};

export default GithubCard;