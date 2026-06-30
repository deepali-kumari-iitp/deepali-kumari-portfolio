import { motion } from "framer-motion";

const NavBrand = () => {
  return (
    <motion.a
      href="#home"
      whileHover={{
        scale: 1.05,
      }}
      className="flex items-center gap-3"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-sky-500 text-lg font-bold text-white shadow-[0_0_25px_rgba(139,92,246,.35)]">
        DK
      </div>

      <div className="hidden sm:block">
        <h2 className="text-lg font-bold tracking-wide text-white">
          Deepali Kumari
        </h2>

        <p className="text-xs tracking-[3px] text-slate-400 uppercase">
          Portfolio
        </p>
      </div>
    </motion.a>
  );
};

export default NavBrand;