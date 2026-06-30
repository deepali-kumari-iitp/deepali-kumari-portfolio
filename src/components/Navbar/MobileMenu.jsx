import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Skills", href: "#skills" },
  { title: "Open Source", href: "#opensource" },
  { title: "Achievements", href: "#achievements" },
  { title: "Contact", href: "#contact" },
];

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-2xl text-white backdrop-blur-xl"
      >
        {open ? <HiX /> : <HiMenuAlt3 />}
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />

            {/* Menu */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35 }}
              className="fixed top-0 right-0 z-50 h-screen w-[80%] max-w-[320px] border-l border-white/10 bg-slate-950 p-8"
            >
              <div className="mb-10 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Menu</h2>

                <button
                  onClick={() => setOpen(false)}
                  className="text-3xl text-white"
                >
                  <HiX />
                </button>
              </div>

              <ul className="space-y-7">
                {navLinks.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block text-lg font-medium text-slate-300 transition hover:text-violet-400"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href="/resume/Deepali_Kumari_Resume.pdf"
                download
                className="mt-10 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 py-3 font-semibold text-white"
              >
                Download Resume
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileMenu;