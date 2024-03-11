const tones = Array.from({ length: 10 }).reduce((obj, val, index) => {
  const tone = index == 0 ? "50" : String(index * 100);
  const tones = Array.from({ length: 10 }).reduce((_obj, _val, _index) => {
    const _tone = String(_index) + (_index != 0 ? "0" : "");
    _obj[tone + "/" + _tone] = `var(--${tone}-${_tone})`;
    return _obj;
  }, {});
  return { ...tones, ...obj };
}, {});

/** @type {import('tailwindcss').Config} */
module.exports = {
  important: true,
  darkMode: ["media"],
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
    "node_modules/flowbite-react/lib/esm/**/*.js",
    "node_modules/preline/dist/*.js",
  ],
  prefix: "",
  theme: {
    screens: {
      vm: "320px",

      xs: "375px",

      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",

      // Custom Screen
      custom_navbar_1: "420px",
      custom_navbar_2: "484px",
      custom_navbar_3: "536px",

      // Custom Screen
      bg_image_1: "1120px",
    },

    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },

    extend: {
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        goyang: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        shimmer: {
          from: {
            backgroundPosition: "0 0",
          },
          to: {
            backgroundPosition: "-200% 0",
          },
        },
      },

      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",

        "spin-slow": "spin 3s linear infinite",
        goyang: "goyang 1s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },

      spacing: {
        11: "2.75rem",
      },

      colors: {
        color_custom: {
          ...tones,
          900: "var(--900)",
          800: "var(--800)",
          700: "var(--700)",
          600: "var(--600)",
          500: "var(--500)",
          400: "var(--400)",
          300: "var(--300)",
          200: "var(--200)",
          100: "var(--100)",
          50: "var(--50)",
        },

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("tailwindcss-animated"),
    require("flowbite/plugin"),
    require("preline/plugin"),
    require("daisyui"),
  ],
};
