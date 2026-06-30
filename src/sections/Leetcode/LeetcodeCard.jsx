import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import leetcode from "../../data/leetcode";

const LeetcodeCard = () => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
      }}
      className="mx-auto max-w-5xl overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] p-10 backdrop-blur-3xl"
    >
      <div className="flex flex-col items-center text-center">

        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 text-5xl text-white shadow-lg">
          <SiLeetcode />
        </div>

        <h2 className="mt-8 text-4xl font-black text-white">
          {leetcode.username}
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-400">
          {leetcode.quote}
        </p>

        <a
          href={leetcode.profile}
          target="_blank"
          rel="noreferrer"
          className="mt-10 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105"
        >
          Visit My Profile
        </a>

      </div>
    </motion.div>
  );
};

export default LeetcodeCard;