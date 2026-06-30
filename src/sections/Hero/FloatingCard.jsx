import { motion } from "framer-motion";

const FloatingCard = ({ title, value, top, left }) => {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 5,
      }}
      style={{
        top,
        left,
      }}
      className="absolute rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl"
    >
      <p className="text-xs uppercase tracking-widest text-slate-400">
        {title}
      </p>

      <h3 className="mt-2 text-lg font-bold text-white">
        {value}
      </h3>
    </motion.div>
  );
};

export default FloatingCard;