import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

const socials = [
  {
    icon: <FaGithub />,
    link: "https://github.com/deepali-kumari-iitp",
    hover: "hover:text-violet-400",
  },
  {
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/deepali-kumari-545a23314/",
    hover: "hover:text-sky-400",
  },
  {
    icon: <SiLeetcode />,
    link: "https://leetcode.com/u/Deep_kumari_2005/",
    hover: "hover:text-yellow-400",
  },
];

const NavSocial = () => {
  return (
    <div className="hidden items-center gap-3 lg:flex">
      {socials.map((item, index) => (
        <a
          key={index}
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg text-slate-300 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/10 ${item.hover}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default NavSocial;