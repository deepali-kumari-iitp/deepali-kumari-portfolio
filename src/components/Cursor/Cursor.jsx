import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 768) return;

    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const enter = () => setHover(true);
    const leave = () => setHover(false);

    window.addEventListener("mousemove", move);

    document
      .querySelectorAll("a,button")
      .forEach((el) => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });

    return () => {
      window.removeEventListener("mousemove", move);

      document
        .querySelectorAll("a,button")
        .forEach((el) => {
          el.removeEventListener("mouseenter", enter);
          el.removeEventListener("mouseleave", leave);
        });
    };
  }, []);

  if (window.innerWidth < 768) return null;

  return (
    <>
      <motion.div
        animate={{
          x: position.x - 8,
          y: position.y - 8,
          scale: hover ? 1.7 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[999] h-4 w-4 rounded-full bg-violet-400"
      />

      <motion.div
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: hover ? 1.4 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 22,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[998] h-10 w-10 rounded-full border border-sky-400/60"
      />
    </>
  );
};

export default Cursor;