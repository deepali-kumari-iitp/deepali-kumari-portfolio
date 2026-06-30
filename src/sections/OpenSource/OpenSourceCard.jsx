import { motion } from "framer-motion";
import { FaCodeBranch } from "react-icons/fa6";

const OpenSourceCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
      }}
      className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-3xl transition-all duration-500 hover:border-violet-400/30 hover:shadow-[0_0_40px_rgba(139,92,246,.15)]"
    >
      <div
        className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${item.color} opacity-20 blur-[120px]`}
      />

      <div className="relative z-10">

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-2xl text-white`}
        >
          <FaCodeBranch />
        </div>

        <h3 className="mt-8 text-3xl font-bold text-white">
          {item.title}
        </h3>

        <p className="mt-3 text-lg text-violet-300">
          {item.role}
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
          <p className="text-slate-400">
            {item.value}
          </p>
        </div>

      </div>
    </motion.div>
  );
};

export default OpenSourceCard;