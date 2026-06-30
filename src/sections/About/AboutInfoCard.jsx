import { motion } from "framer-motion";
import {
  HiAcademicCap,
  HiMapPin,
  HiBriefcase,
  HiSparkles,
} from "react-icons/hi2";

const info = [
  {
    icon: <HiAcademicCap />,
    title: "Education",
    value: "IIT Patna",
    color: "from-violet-500 to-sky-500",
  },
  {
    icon: <HiMapPin />,
    title: "Location",
    value: "Patna, Bihar",
    color: "from-pink-500 to-violet-500",
  },
  {
    icon: <HiBriefcase />,
    title: "Experience",
    value: "2 Internships",
    color: "from-cyan-500 to-sky-500",
  },
  {
    icon: <HiSparkles />,
    title: "Availability",
    value: "Open to Internships",
    color: "from-emerald-500 to-teal-500",
  },
];

const AboutInfoCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-3xl"
    >
      {/* Glass Reflection */}

      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent" />

      {/* Glow */}

      <div className="absolute -left-24 top-0 h-60 w-60 rounded-full bg-violet-500/10 blur-[120px]" />

      {/* Badge */}

      <div className="relative z-10 inline-flex rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-5 py-2 text-sm font-semibold text-white shadow-lg">
        Developer Profile
      </div>

      {/* Cards */}

      <div className="relative z-10 mt-8 space-y-5">
        {info.map((item) => (
          <motion.div
            key={item.title}
            whileHover={{
              scale: 1.02,
              x: 6,
            }}
            transition={{ duration: 0.25 }}
            className="group flex items-center gap-5 rounded-3xl border border-white/5 bg-white/[0.03] p-5 transition-all duration-300 hover:border-violet-400/30 hover:bg-white/[0.07]"
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-2xl text-white shadow-lg`}
            >
              {item.icon}
            </div>

            <div>
              <p className="text-sm text-slate-400">
                {item.title}
              </p>

              <h3 className="mt-1 text-xl font-semibold text-white">
                {item.value}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Divider */}

      <div className="relative z-10 my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Bottom Stats */}

      <div className="relative z-10 grid grid-cols-3 gap-4">

        <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center">
          <h3 className="text-2xl font-bold text-violet-300">
            9.0
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            CPI
          </p>
        </div>

        <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center">
          <h3 className="text-2xl font-bold text-sky-300">
            55+
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            PRs
          </p>
        </div>

        <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-center">
          <h3 className="text-2xl font-bold text-pink-300">
            3
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Projects
          </p>
        </div>

      </div>
    </motion.div>
  );
};

export default AboutInfoCard;