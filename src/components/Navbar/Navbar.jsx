import NavBrand from "./NavBrand";
import DesktopMenu from "./DesktopMenu";
import NavSocial from "./NavSocial";
import NavResumeButton from "./NavResumeButton";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  return (
    <header className="fixed top-5 left-0 right-0 z-50">
      <div className="mx-auto w-[94%] max-w-[1500px]">
        <nav
          className="
            relative
            flex
            h-[82px]
            items-center
            justify-between
            rounded-[28px]
            border
            border-white/10
            bg-slate-900/35
            px-7
            backdrop-blur-3xl
            shadow-[0_20px_60px_rgba(0,0,0,.45)]
            before:absolute
            before:inset-0
            before:rounded-[28px]
            before:bg-gradient-to-r
            before:from-white/[0.05]
            before:via-transparent
            before:to-transparent
            before:pointer-events-none
          "
        >
          {/* Left */}
          <NavBrand />

          {/* Center */}
          <DesktopMenu />

          {/* Right */}
          <div className="flex items-center gap-4">
            <NavSocial />
            <NavResumeButton />
            <MobileMenu />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;