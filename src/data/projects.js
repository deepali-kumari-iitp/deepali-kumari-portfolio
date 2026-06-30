import AuraShieldImg from "../assets/aurashield-home.png";
import GlowPuneImg from "../assets/glowpune-home.png";
import FutureForgeImg from "../assets/futureforge-home.png";

const projects = [
  {
    id: 1,
    featured: true,
    title: "AuraShield AI",
    category: "AI-Powered Android Application",

    description:
      "AuraShield AI is an Android application that detects AI-generated deepfake voice scams in real time using TensorFlow Lite and Mel Spectrogram audio processing. The app performs complete on-device inference to help protect users from fraudulent UPI voice scams while preserving privacy.",

    image: AuraShieldImg,

    github: "https://github.com/deepali-kumari-iitp/AuraShield_AI",

    live: "",

    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "TensorFlow Lite",
      "Python",
      "Android Studio",
    ],
  },

  {
    id: 2,
    featured: true,
    title: "GlowPune",
    category: "AI Powered Home Salon Marketplace",

    description:
      "GlowPune is a modern beauty services marketplace featuring AI Beauty Advisor, facial analysis, salon discovery, authentication, memberships, and a fully responsive user experience designed with React.",

    image: GlowPuneImg,

    github: "https://github.com/deepali-kumari-iitp",

    live:
      "https://glow-pune-i71hp69eo-deepalixyz01-3158s-projects.vercel.app/",

    technologies: [
      "React",
      "Tailwind CSS",
      "Firebase",
      "Clerk",
      "Vercel",
    ],
  },

  {
    id: 3,
    featured: true,
    title: "FutureForge",
    category: "Innovation & Career Platform",

    description:
      "FutureForge is a responsive platform that helps students discover innovation programs, career opportunities, hackathons, and technology resources through an intuitive and modern interface.",

    image: FutureForgeImg,

    github: "https://github.com/deepali-kumari-iitp",

    live:
      "https://futureforge-5z9ryft3n-deepalixyz01-3158s-projects.vercel.app/",

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
    ],
  },
];

export default projects;