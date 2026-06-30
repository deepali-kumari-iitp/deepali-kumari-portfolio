import { motion } from "framer-motion";

const timeline = [
  {
    year: "2024",
    title: "Started at IIT Patna",
    description:
      "Began my Bachelor of Science in Computer Science & Data Analytics and started building a strong foundation in programming and problem solving.",
  },
  {
    year: "2025",
    title: "Explored Modern Development",
    description:
      "Started learning React, Node.js, Full Stack Development, Artificial Intelligence, and actively participated in hackathons and open-source programs.",
  },
  {
    year: "2026",
    title: "Real World Experience",
    description:
      "Worked on internships, built production-ready projects, collaborated with teams, and contributed to open source while continuously improving my engineering skills.",
  },
  {
    year: "Present",
    title: "Building for the Future",
    description:
      "Focused on building impactful products, strengthening problem-solving skills, and preparing for Software Development internship opportunities.",
  },
];

const JourneyTimeline = () => {
  return (
    <div className="relative mx-auto mt-20 max-w-5xl">

      <div className="absolute left-7 top-0 h-full w-[2px] bg-gradient-to-b from-violet-500 via-sky-400 to-transparent" />

      <div className="space-y-14">

        {timeline.map((item, index) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.6,
            }}
            viewport={{ once: true }}
            className="relative flex gap-8"
          >
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 font-bold text-white shadow-lg">
              ●
            </div>

            <div className="flex-1 rounded-[30px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl transition duration-300 hover:border-violet-400/30 hover:-translate-y-1">
              <p className="text-sm font-semibold tracking-[4px] text-violet-400 uppercase">
                {item.year}
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-400">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default JourneyTimeline;