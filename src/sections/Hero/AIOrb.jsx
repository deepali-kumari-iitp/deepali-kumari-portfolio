import { motion } from "framer-motion";

const AIOrb = () => {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        repeat: Infinity,
        duration: 6,
        ease: "easeInOut",
      }}
      className="absolute -top-16 right-8"
    >
      <div className="relative flex h-36 w-36 items-center justify-center">

        <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="absolute inset-2 rounded-full border border-violet-400/30" />

        <div className="absolute inset-5 rounded-full border border-sky-400/20" />

        <div className="h-20 w-20 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-sky-400 shadow-[0_0_70px_rgba(139,92,246,.6)]" />

      </div>
    </motion.div>
  );
};

export default AIOrb;