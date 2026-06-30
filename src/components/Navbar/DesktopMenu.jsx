import { motion } from "framer-motion";

const navLinks = [
  {
    title: "Home",
    href: "#home",
  },
  {
    title: "About",
    href: "#about",
  },
  {
    title: "Projects",
    href: "#projects",
  },
  {
    title: "Skills",
    href: "#skills",
  },
  {
    title: "Open Source",
    href: "#opensource",
  },
  {
    title: "Achievements",
    href: "#achievements",
  },
  {
    title: "Contact",
    href: "#contact",
  },
];

const DesktopMenu = () => {
  return (
    <ul className="hidden items-center gap-9 xl:flex">
      {navLinks.map((link) => (
        <li key={link.title}>
          <a
            href={link.href}
            className="group relative text-[15px] font-medium tracking-wide text-slate-300 transition duration-300 hover:text-white"
          >
            {link.title}

            {/* Underline */}
            <motion.span
              className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-400 transition-all duration-300 group-hover:w-full"
            />

            {/* Glow Dot */}
            <span className="absolute -bottom-[9px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet-400 opacity-0 transition duration-300 group-hover:opacity-100" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default DesktopMenu;