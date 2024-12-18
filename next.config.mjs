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
  cleanDistDir: true,
  experimental: {
    turbo: {
      rules: {
        "*.svg": {
          loaders: ["@svgr/webpack"],
          as: "*.js",
        },
      },
      resolveExtensions: [
        ".mdx",
        ".tsx",
        ".ts",
        ".jsx",
        ".js",
        ".mjs",
        ".json",
      ],
    },
  },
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
});
export default nextConfig;
