/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#06070A",
          900: "#0A0B0F",
          850: "#0E1014",
          800: "#13151B",
          700: "#1B1E26",
          600: "#272B35",
        },
        bone: {
          50: "#F7F7F4",
          100: "#EFEFEA",
          200: "#D9D9D2",
          300: "#B7B7AE",
          400: "#8A8A82",
        },
        lime: {
          DEFAULT: "#C8F33C",
          soft: "#D7F86B",
          deep: "#9FD000",
        },
      },
      fontFamily: {
        display: ['"Clash Display"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"General Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "10xl": ["9.5rem", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "11xl": ["12rem", { lineHeight: "0.9", letterSpacing: "-0.045em" }],
      },
      letterSpacing: {
        tightest: "-0.055em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.35" },
          "50%": { opacity: "0.85" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-fast": "marquee 22s linear infinite",
        floaty: "floaty 7s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "pulse-glow": "pulseGlow 4.5s ease-in-out infinite",
        "spin-slow": "spinSlow 26s linear infinite",
      },
    },
  },
  plugins: [],
};
