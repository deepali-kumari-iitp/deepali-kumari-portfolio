import { motion } from "framer-motion";

const AchievementCard = ({ achievement }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative flex gap-8"
    >
      {/* Timeline */}

      <div className="flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 font-bold text-white">
          ★
        </div>

        <div className="mt-2 h-full w-[2px] bg-gradient-to-b from-violet-500 to-transparent" />
      </div>

      {/* Content */}

      <div className="flex-1 rounded-[30px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl transition duration-300 hover:border-violet-400/30 hover:-translate-y-1">
        <p className="text-sm uppercase tracking-[4px] text-violet-400">
          {achievement.year}
        </p>

        <h3 className="mt-2 text-3xl font-bold text-white">
          {achievement.title}
        </h3>

        <h4 className="mt-2 text-lg text-sky-300">
          {achievement.subtitle}
        </h4>

        <p className="mt-5 leading-8 text-slate-400">
          {achievement.description}
        </p>
      </div>
    </motion.div>
  );
};

export default AchievementCard;