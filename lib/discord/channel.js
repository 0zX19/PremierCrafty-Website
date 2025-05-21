import { listUrlApi } from "./url";

/**
 * @param {string} guildId
 * @param {string} channelId
 * @returns {Promise<object>}
 */
export async function fetchGuildChannelById(guildId, channelId) {
	const BOT_TOKEN = process.env.NEXT_PRIVATE_BOT_TOKEN;

	if (typeof channelId !== "string") {
		throw new TypeError("Parameter channelId harus berupa string.");
	}

	await new Promise((resolve) => setTimeout(resolve, 150));

	try {
		if (!guildId || !BOT_TOKEN) {
			throw new Error("Environment variables NEXT_PUBLIC_GUILD_ID or NEXT_PRIVATE_BOT_TOKEN are missing.");
		}

		/**
		 * @type {HeadersInit}
		 */
		const headers = { Accept: "*/*", Authorization: `Bot ${BOT_TOKEN}`, "Content-Type": "application/json" };

		const url = listUrlApi.channel(channelId);

		const response = await fetch(url, { method: "GET", headers, next: { revalidate: 30 } });

		if (!response.ok) {
			console.error(`Error (Fetch Guild Channel): ${response.status} - ${response.statusText}`);
			return null;
		}

		return await response.json();
	} catch (error) {
		console.error("Failed to fetch channel:", error);
		return null;
	}
}

/**
 * @param {string} channelId
 * @returns {Promise<object>}
 */
export async function getChannelPremier(channelId) {
	const BOT_TOKEN = process.env.NEXT_PUBLIC_GUILD_ID;
	return await fetchGuildChannelById(BOT_TOKEN, channelId);
}
