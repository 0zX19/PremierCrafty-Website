import runtimeCaching from "next-pwa/cache.js";
import PWA from "next-pwa";

const withPWA = PWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  runtimeCaching,
  buildExcludes: [/middleware-manifest.json$/],
  disable: process.env.NODE_ENV === "development",
});

/**
 * @type {(config: import('next').NextConfig) => import('next').NextConfig & PWA.PWAConfig}
 */
const nextConfig = withPWA({
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
  },
  swcMinify: true,
  images: {
    remotePatterns: [
      { hostname: "cdn.discordapp.com", protocol: "https" },
      { hostname: "media.discordapp.net", protocol: "https" },
      { hostname: "api.uifaces.co", protocol: "https" },
      { hostname: "randomuser.me", protocol: "https" },
      { hostname: "imgur.com" },
    ],
  },

  // i18n: {
  //   locales: ["en", "id"],
  //   defaultLocale: "id",
  // },

  env: {
    KEY_SITE: process.env.HCAPTCHA_KEY_SITE,
    ACCESS_KEY: process.env.ACCESS_KEY,
    WEBHOOK_KEY: process.env.WEBHOOK_CONTACTUS,
    BOT_TOKEN: process.env.BOT_TOKEN,
  },
});
export default nextConfig;
