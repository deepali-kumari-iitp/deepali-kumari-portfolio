// ======================================================
// Deepali Portfolio Theme Configuration
// Central Design System
// ======================================================

export const theme = {
  colors: {
    background: "#050816",
    surface: "#0B1120",
    card: "rgba(15,23,42,0.55)",

    text: "#F8FAFC",
    textSecondary: "#94A3B8",

    primary: "#8B5CF6",
    secondary: "#38BDF8",
    success: "#10B981",
    accent: "#EC4899",

    border: "rgba(255,255,255,0.08)",

    white: "#FFFFFF",
    black: "#000000",
  },

  gradients: {
    primary:
      "linear-gradient(135deg,#8B5CF6 0%,#38BDF8 100%)",

    aurora:
      "linear-gradient(135deg,#8B5CF6 0%,#EC4899 45%,#38BDF8 100%)",

    glow:
      "radial-gradient(circle,#8B5CF655 0%,transparent 70%)",
  },

  shadows: {
    small: "0 5px 20px rgba(0,0,0,.20)",

    medium: "0 15px 40px rgba(0,0,0,.35)",

    large: "0 25px 70px rgba(0,0,0,.50)",

    glowPurple: "0 0 40px rgba(139,92,246,.45)",

    glowBlue: "0 0 40px rgba(56,189,248,.35)",

    glowPink: "0 0 35px rgba(236,72,153,.35)",
  },

  blur: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "40px",
  },

  radius: {
    xs: "6px",
    sm: "10px",
    md: "16px",
    lg: "22px",
    xl: "32px",
    full: "999px",
  },

  transition: {
    fast: "0.25s ease",
    normal: "0.45s ease",
    slow: "0.8s ease",
  },

  container: {
    width: "1280px",
    padding: "1.5rem",
  },

  zIndex: {
    loader: 99999,
    cursor: 9999,
    navbar: 500,
    overlay: 300,
  },
};

export default theme;