// const withPWA = require("next-pwa");

// module.exports = withPWA({
//     images: {
//         domains: [ "cdn.discordapp.com", "media.discordapp.net" ]
//     },
//     pwa: {
//         dest: "public",
//         register: true,
//         skipWaiting: true,
//         disable: process.env.NODE_ENV == "development"
//     }
// });
const runtimeCaching = require("next-pwa/cache");
const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  runtimeCaching,
  buildExcludes: [/middleware-manifest.json$/],
  disable: process.env.NODE_ENV === "development",
});

const nextConfig = withPWA({
  reactStrictMode: true,
  swcMinify: true,
  images: {
        domains: [ "cdn.discordapp.com", "media.discordapp.net", "imgur.com" ]
    },
  i18n: {
    locales: ["fr"],
    defaultLocale: "fr",
  },
});
module.exports = nextConfig;