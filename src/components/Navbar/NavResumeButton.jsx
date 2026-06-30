import { HiArrowDownTray } from "react-icons/hi2";
import { motion } from "framer-motion";

const NavResumeButton = () => {
  return (
    <motion.a
      href="/resume/Deepali_Kumari_Resume.pdf"
      download="Deepali_Kumari_Resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{
        scale: 1.05,
        y: -2,
      }}
      whileTap={{
        scale: 0.96,
      }}
      className="group relative hidden overflow-hidden rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(139,92,246,.35)] transition-all duration-300 lg:inline-flex items-center gap-2"
    >
      <span className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <span className="relative z-10">
        Resume
      </span>

      <HiArrowDownTray className="relative z-10 text-lg transition-transform duration-300 group-hover:translate-y-1" />
    </motion.a>
  );
};

export default NavResumeButton;