import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

const HeroContent = () => {
  return (
    <div className="flex flex-col justify-center">

      <HeroBadge />

      {/* Heading */}

      <motion.h1
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-8 max-w-3xl text-6xl font-black leading-[1.05] tracking-tight text-white md:text-7xl xl:text-8xl"
      >
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
          Deepali Kumari
        </span>
      </motion.h1>

      {/* Subtitle */}

      <motion.h2
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.8 }}
        className="mt-7 max-w-xl text-2xl leading-relaxed text-slate-300"
      >
        Computer Science & Data Analytics Undergraduate
        <br />
        at{" "}
        <span className="font-semibold text-white">
          Indian Institute of Technology Patna
        </span>
      </motion.h2>

      {/* Typing Animation */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 h-12 text-3xl font-bold text-violet-400"
      >
        <TypeAnimation
          sequence={[
            "Full Stack Developer",
            1800,
            "Frontend Developer",
            1800,
            "AI Enthusiast",
            1800,
            "Open Source Contributor",
            1800,
          ]}
          speed={45}
          repeat={Infinity}
        />
      </motion.div>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="mt-8 max-w-2xl text-lg leading-9 text-slate-400"
      >
        I build modern web applications, AI-powered solutions, and intuitive
        digital products that combine clean architecture with exceptional user
        experiences. I enjoy solving real-world problems through technology,
        continuously learning modern tools, and contributing to open source.
      </motion.p>

      {/* Buttons */}

      <HeroButtons />

      {/* Stats */}

      <HeroStats />

    </div>
  );
};

export default HeroContent;