import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";

const HeroBadge = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-2 backdrop-blur-xl"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"></span>
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
      </span>

      <HiSparkles className="text-emerald-400" />

      <span className="text-sm font-medium text-emerald-300">
        Available for Internships
      </span>
    </motion.div>
  );
};

export default HeroBadge;