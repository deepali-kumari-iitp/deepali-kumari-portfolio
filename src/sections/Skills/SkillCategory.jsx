import { motion } from "framer-motion";
import SkillBadge from "./SkillBadge";

const SkillCategory = ({ category, items }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{
        y: -6,
      }}
      className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-3xl transition-all duration-500 hover:border-violet-400/30 hover:shadow-[0_0_40px_rgba(139,92,246,.15)]"
    >
      {/* Glass Reflection */}

      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent opacity-80" />

      {/* Glow */}

      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/10 blur-[90px]" />

      <div className="relative z-10">

        <h3 className="mb-6 text-2xl font-bold text-white">
          {category}
        </h3>

        <div className="flex flex-wrap gap-3">
          {items.map((item) => (
            <SkillBadge
              key={item}
              skill={item}
            />
          ))}
        </div>

      </div>
    </motion.div>
  );
};

export default SkillCategory;