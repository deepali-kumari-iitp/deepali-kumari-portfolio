import { motion } from "framer-motion";

const OrbitIcon = ({ icon, top, left, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        y: [0, -10, 0],
        rotate: [0, 6, -6, 0],
      }}
      transition={{
        delay,
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        top,
        left,
      }}
      className="absolute flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl backdrop-blur-xl shadow-lg"
    >
      {icon}
    </motion.div>
  );
};

export default OrbitIcon;