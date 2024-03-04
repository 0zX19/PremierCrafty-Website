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
  swcMinify: true,
  images: {
    domains: ["cdn.discordapp.com", "media.discordapp.net", "imgur.com"],
  },
  i18n: {
    locales: ["en-EN", "en-ID"],
    defaultLocale: "en-ID",
  },
  env: {
    KEY_SITE: process.env.HCAPTCHA_KEY_SITE,
  },
});
export default nextConfig;
