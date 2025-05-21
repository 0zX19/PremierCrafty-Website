import PWA from "next-pwa";
import runtimeCaching from "next-pwa/cache.js";

const withPWA = PWA({
	dest: "public",
	cleanupOutdatedCaches: true,
	dontCacheBustURLsMatching: /_next|static/,
	runtimeCaching,
	buildExcludes: [/middleware-manifest.json$/],
	disable: process.env.NODE_ENV === "development",
});

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
	reactStrictMode: true,
	experimental: {},
	images: {
		remotePatterns: [
			{ hostname: "cdn.discordapp.com", protocol: "https" },
			{ hostname: "discord.com", protocol: "https" },
			{ hostname: "discord.com/api/v10", protocol: "https" },
			{ hostname: "media.discordapp.net", protocol: "https" },
			{ hostname: "api.uifaces.co", protocol: "https" },
			{ hostname: "randomuser.me", protocol: "https" },
			{ hostname: "imgur.com" },
			{ hostname: "upload.wikimedia.org", protocol: "https" },
		],
		unoptimized: process.env.NODE_ENV === "development",
	},
};
export default withPWA(nextConfig);
