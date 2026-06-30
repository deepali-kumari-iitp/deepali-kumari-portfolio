import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiTensorflow,
} from "react-icons/si";

const techStack = [
  {
    icon: <FaReact className="text-sky-400" />,
    name: "React",
    code: "Building beautiful interfaces...",
  },
  {
    icon: <SiTailwindcss className="text-cyan-400" />,
    name: "Tailwind CSS",
    code: "Crafting premium UI...",
  },
  {
    icon: <FaNodeJs className="text-green-400" />,
    name: "Node.js",
    code: "Scalable backend architecture...",
  },
  {
    icon: <SiTensorflow className="text-orange-400" />,
    name: "TensorFlow Lite",
    code: "AI-powered mobile solutions...",
  },
  {
    icon: <FaGitAlt className="text-red-500" />,
    name: "Git & GitHub",
    code: "Version controlling everything...",
  },
];

const CodeWindow = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative w-full max-w-2xl overflow-hidden rounded-[32px] border border-white/10 bg-[#0F172A]/80 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,.45)]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>

        <p className="text-sm text-slate-400">
          deepali-portfolio.jsx
        </p>
      </div>

      {/* Content */}
      <div className="space-y-5 p-6">
        {techStack.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.15,
            }}
            className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 transition-all duration-300 hover:border-violet-500/30 hover:bg-white/10"
          >
            <div className="mt-1 text-2xl">
              {item.icon}
            </div>

            <div>
              <h3 className="font-semibold text-white">
                {item.name}
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                {item.code}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CodeWindow;