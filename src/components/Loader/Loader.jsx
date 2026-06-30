import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const loadingTexts = [
  "Initializing Developer Workspace...",
  "Loading Projects...",
  "Connecting GitHub...",
  "Preparing Experience...",
  "Launching Portfolio...",
];

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1;

        if (next === 20) setTextIndex(1);
        if (next === 40) setTextIndex(2);
        if (next === 60) setTextIndex(3);
        if (next === 80) setTextIndex(4);

        if (next >= 100) {
          clearInterval(progressInterval);

          setTimeout(() => {
            setIsLoading(false);
          }, 500);

          return 100;
        }

        return next;
      });
    }, 28);

    return () => clearInterval(progressInterval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050816]"
        >
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-wide text-white"
          >
            Deepali Portfolio
          </motion.h1>

          <motion.p
            key={textIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8 text-gray-400"
          >
            {loadingTexts[textIndex]}
          </motion.p>

          <div className="mt-10 h-[5px] w-[320px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-sky-400 to-pink-500"
              initial={{ width: 0 }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                ease: "easeInOut",
              }}
            />
          </div>

          <div className="mt-5 font-mono text-sm tracking-widest text-violet-300">
            {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;