import PWA from "next-pwa";
import runtimeCaching from "next-pwa/cache.js";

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
      { hostname: "discord.com", protocol: "https" },
      { hostname: "discord.com/api/v10", protocol: "https" },
      { hostname: "media.discordapp.net", protocol: "https" },
      { hostname: "api.uifaces.co", protocol: "https" },
      { hostname: "randomuser.me", protocol: "https" },
      { hostname: "imgur.com" },
    ],
  },
  env: {
    SITE_KEY: process.env.HCAPTCHA_SITE_KEY,
    SECRET_KEY: process.env.HCAPTCHA_SECRET_KEY,
    WEBHOOK_KEY: process.env.WEBHOOK_CONTACTUS,
    BOT_TOKEN: process.env.BOT_TOKEN,
    VERIFY_URL: process.env.VERIFY_URL,
    PHONE_WA: process.env.PHONE_WA,
  },
});
export default nextConfig;
