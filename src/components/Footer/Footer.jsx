import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiArrowUp } from "react-icons/hi";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B1220]">

      {/* Background Glow */}

      <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto flex w-[94%] max-w-[1500px] flex-col items-center py-16">

        {/* Logo */}

        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-sky-500 text-2xl font-bold text-white shadow-[0_0_35px_rgba(139,92,246,.35)]">
          DK
        </div>

        <h2 className="mt-6 text-3xl font-bold text-white">
          Deepali Kumari
        </h2>

        <p className="mt-4 max-w-2xl text-center leading-8 text-slate-400">
          Thank you for visiting my portfolio. I'm always excited to connect
          with people who enjoy building meaningful technology and solving
          real-world problems.
        </p>

        {/* Social */}

        <div className="mt-10 flex gap-5">

          <a
            href="https://github.com/deepali-kumari-iitp"
            target="_blank"
            rel="noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-xl text-white transition-all duration-300 hover:-translate-y-2 hover:border-violet-400 hover:text-violet-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/deepali-kumari-545a23314/"
            target="_blank"
            rel="noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-xl text-white transition-all duration-300 hover:-translate-y-2 hover:border-sky-400 hover:text-sky-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://leetcode.com/u/Deep_kumari_2005/"
            target="_blank"
            rel="noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-xl text-white transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400 hover:text-yellow-300"
          >
            <SiLeetcode />
          </a>

        </div>

        {/* Divider */}

        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}

        <div className="flex w-full flex-col items-center justify-between gap-6 text-center text-slate-400 md:flex-row">

          <p>
            © {new Date().getFullYear()} Deepali Kumari. All Rights Reserved.
          </p>

          <p>
            Designed & Developed with ❤️ using React & Tailwind CSS
          </p>

          <button
            onClick={scrollTop}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-sky-500 text-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(139,92,246,.35)]"
          >
            <HiArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;