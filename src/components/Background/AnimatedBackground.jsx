import { motion } from "framer-motion";

const blobs = [
  {
    size: 420,
    top: "-8%",
    left: "-10%",
    color: "#8B5CF6",
    duration: 18,
  },
  {
    size: 340,
    bottom: "-12%",
    right: "-8%",
    color: "#38BDF8",
    duration: 22,
  },
  {
    size: 260,
    top: "40%",
    left: "58%",
    color: "#EC4899",
    duration: 20,
  },
];

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#050816]">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
          linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)
        `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Aurora Blobs */}
      {blobs.map((blob, index) => (
        <motion.div
          key={index}
          animate={{
            x: [0, 60, -40, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: blob.duration,
            ease: "easeInOut",
          }}
          className="absolute rounded-full blur-[120px]"
          style={{
            width: blob.size,
            height: blob.size,
            background: blob.color,
            top: blob.top,
            left: blob.left,
            right: blob.right,
            bottom: blob.bottom,
            opacity: 0.16,
          }}
        />
      ))}

      {/* Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
    </div>
  );
};

export default AnimatedBackground;