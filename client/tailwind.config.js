/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#613B1F",
        "on-primary": "#FFFFFF",
        "primary-container": "#7C5234",
        "on-primary-container": "#FFFFFF",
        secondary: "#4E6447",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#D0EAC5",
        "on-secondary-container": "#21351C",
        tertiary: "#7A5411",
        "on-tertiary": "#FFFFFF",
        "tertiary-container": "#FFEEDB",
        "on-tertiary-container": "#442B00",
        "muted-gold": "#B88A44",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
        "error-container": "#FFDAD6",
        "on-error-container": "#93000A",
        background: "#FEF9EF",
        "on-background": "#1D1C16",
        surface: "#FEF9EF",
        "surface-dim": "#DEDAD0",
        "surface-bright": "#FEF9EF",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#F8F3E9",
        "surface-container": "#F2EDE3",
        "surface-container-high": "#ECE8DE",
        "surface-container-highest": "#E7E2D8",
        "on-surface": "#1D1C16",
        "surface-variant": "#F2DFD4",
        "on-surface-variant": "#51443D",
        outline: "#83746B",
        "outline-variant": "#D5C3B9",
        "inverse-surface": "#32302A",
        "inverse-on-surface": "#F5F0E6",
        "inverse-primary": "#F3BB96",
        shadow: "#301400",
        scrim: "#1D1C16",
      },

      fontFamily: {
        display:  ['"Crimson Pro"', "Georgia", "serif"],
        headline: ['"Crimson Pro"', "Georgia", "serif"],
        title:    ["Lato", "system-ui", "sans-serif"],
        body:     ["Lato", "system-ui", "sans-serif"],
        label:    ["Lato", "system-ui", "sans-serif"],
        mono:     ['"Source Code Pro"', "ui-monospace", "monospace"],
      },

      fontSize: {
        "display-lg":        ["44px", { lineHeight: "50px", letterSpacing: "-0.4px",  fontWeight: "600" }],
        "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "600" }],
        "headline-lg":       ["32px", { lineHeight: "38px", letterSpacing: "-0.2px",  fontWeight: "600" }],
        "headline-md":       ["24px", { lineHeight: "30px", letterSpacing: "0px",     fontWeight: "600" }],
        "title-lg":          ["20px", { lineHeight: "28px", letterSpacing: "0px",     fontWeight: "700" }],
        "title-md":          ["16px", { lineHeight: "24px", letterSpacing: "0.1px",   fontWeight: "700" }],
        "body-lg":           ["16px", { lineHeight: "24px", letterSpacing: "0px",     fontWeight: "400" }],
        "body-md":           ["14px", { lineHeight: "21px", letterSpacing: "0.1px",   fontWeight: "400" }],
        "label-lg":          ["14px", { lineHeight: "20px", letterSpacing: "0.2px",   fontWeight: "700" }],
        "label-sm":          ["12px", { lineHeight: "16px", letterSpacing: "0.3px",   fontWeight: "700" }],
        "mono-timer":        ["40px", { lineHeight: "46px", letterSpacing: "-0.5px",  fontWeight: "600" }],
        "mono-timer-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.4px",  fontWeight: "600" }],
        "mono-stat":         ["14px", { lineHeight: "20px", letterSpacing: "0px",     fontWeight: "600" }],
      },

      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "48px",
        "page-margin": "24px",
      },

      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },

      // Warm brown-tinted shadows (rgba(48, 20, 0, 0.10))
      boxShadow: {
        sm: "0 1px 2px rgba(48, 20, 0, 0.10)",
        md: "0 4px 12px rgba(48, 20, 0, 0.10)",
        lg: "0 10px 30px rgba(48, 20, 0, 0.10)",
      },

      transitionDuration: {
        "state-change": "180ms",
        "surface-enter": "280ms",
        "surface-exit": "180ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
      keyframes: {
        "surface-enter": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to:   { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "surface-enter": "surface-enter 280ms cubic-bezier(0.2, 0, 0, 1) both",
      },
    },
  },
  plugins: [],
};