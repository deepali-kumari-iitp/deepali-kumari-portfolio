import CodeWindow from "./CodeWindow";
import AIOrb from "./AIOrb";
import FloatingCard from "./FloatingCard";
import OrbitIcon from "./OrbitIcon";
import Particles from "./Particles";

import {
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiTensorflow,
} from "react-icons/si";

const HeroWorkspace = () => {
  return (
    <div className="relative flex h-[760px] items-center justify-center xl:pl-10 overflow-hidden">

      <Particles />

      <div className="absolute h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-[150px]" />

      <CodeWindow />

      <AIOrb />

      <FloatingCard
        title="Open Source"
        value="55+ PRs"
        top="10%"
        left="-8%"
      />

      <FloatingCard
        title="Projects"
        value="3 Featured"
        top="74%"
        left="-2%"
      />

      <FloatingCard
        title="Experience"
        value="2 Internships"
        top="28%"
        left="82%"
      />

      <OrbitIcon
        icon={<FaReact className="text-sky-400" />}
        top="4%"
        left="70%"
      />

      <OrbitIcon
        icon={<SiTailwindcss className="text-cyan-400" />}
        top="68%"
        left="78%"
        delay={0.5}
      />

      <OrbitIcon
        icon={<FaNodeJs className="text-green-400" />}
        top="18%"
        left="6%"
        delay={1}
      />

      <OrbitIcon
        icon={<SiTensorflow className="text-orange-400" />}
        top="82%"
        left="62%"
        delay={1.5}
      />

    </div>
  );
};

export default HeroWorkspace;