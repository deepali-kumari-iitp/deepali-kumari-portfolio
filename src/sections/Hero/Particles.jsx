import { motion } from "framer-motion";

const particles = Array.from({ length: 25 });

const Particles = () => {
  return (
    <>
      {particles.map((_, index) => (
        <motion.span
          key={index}
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: [0.2, 0.7, 0.2],
            y: [30, -40, 30],
          }}
          transition={{
            repeat: Infinity,
            duration: 6 + Math.random() * 4,
            delay: Math.random() * 3,
          }}
          className="absolute h-1.5 w-1.5 rounded-full bg-violet-400"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </>
  );
};

export default Particles;