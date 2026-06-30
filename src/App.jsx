import AnimatedBackground from "./components/Background/AnimatedBackground";
import Cursor from "./components/Cursor/Cursor";
import Navbar from "./components/Navbar/Navbar";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import Footer from "./components/Footer/Footer";

import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Education from "./sections/Education/Education";
import Projects from "./sections/Projects/Projects";
import Skills from "./sections/Skills/Skills";
import OpenSource from "./sections/OpenSource/OpenSource";
import Achievements from "./sections/Achievements/Achievements";
import Github from "./sections/Github/Github";
import Leetcode from "./sections/Leetcode/Leetcode";
import Contact from "./sections/Contact/Contact";

const App = () => {
  return (
    <>
      <AnimatedBackground />
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Projects />
        <Skills />
        <OpenSource />
        <Achievements />
        <Github />
        <Leetcode />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default App;