import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiDownload } from "react-icons/hi";

const socials = [
  {
    icon: <FaGithub />,
    link: "https://github.com/deepali-kumari-iitp",
  },
  {
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/deepali-kumari-545a23314/",
  },
  {
    icon: <SiLeetcode />,
    link: "https://leetcode.com/u/Deep_kumari_2005/",
  },
];

const HeroButtons = () => {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-5">
      <motion.a
        href="/resume/Deepali_Kumari_Resume.pdf"
        download
        whileHover={{
          scale: 1.05,
          y: -2,
        }}
        whileTap={{
          scale: 0.96,
        }}
        className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 px-8 py-4 font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,.35)] transition-all duration-300 hover:shadow-[0_0_45px_rgba(139,92,246,.55)]"
      >
        Resume

        <HiDownload className="text-lg transition-transform duration-300 group-hover:translate-y-1" />
      </motion.a>

      {socials.map((item) => (
        <motion.a
          key={item.link}
          whileHover={{
            y: -5,
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.95,
          }}
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-xl text-white backdrop-blur-2xl transition-all duration-300 hover:border-violet-400/40 hover:shadow-[0_0_25px_rgba(139,92,246,.2)]"
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
};

export default HeroButtons;