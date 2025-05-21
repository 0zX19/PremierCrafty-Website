import { listUrlApi } from "./url";

/**
 *
 * @param {string} guildId
 * @returns {Promise<object>}
 */
export async function fetchGuildData(guildId) {
	if (typeof guildId !== "string") {
		throw new TypeError("Parameter guildId harus berupa string.");
	}

	await new Promise((resolve) => setTimeout(resolve, 150));

	const BOT_TOKEN = process.env.NEXT_PRIVATE_BOT_TOKEN;

	try {
		if (!BOT_TOKEN) {
			throw new Error("Environment variable NEXT_PRIVATE_BOT_TOKEN is missing.");
		}

		/**
		 * @type {HeadersInit}
		 */
		const headers = { Accept: "*/*", Authorization: `Bot ${BOT_TOKEN}`, "Content-Type": "application/json" };

		const response = await fetch(listUrlApi.guild(guildId), { method: "GET", headers, next: { revalidate: 30 } });

		if (!response.ok) {
			console.error(`Error (Fetch Guild): ${response.status} - ${response.statusText}`);
			return null;
		}

		return await response.json();
	} catch (error) {
		console.error("Failed to fetch guild:", error);
		return null;
	}
}

/**
 * Mengambil data dari server guild.
 * @returns {Promise<object>} - Data server guild.
 */
export const fetchPremierCraftyGuildServer = () => {
	const guildId = process.env.NEXT_PUBLIC_GUILD_ID;
	return fetchGuildData(guildId);
};
