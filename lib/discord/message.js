import { listUrlApi } from "./url";
import { convertAvatar } from "./utils";

/**
 * @typedef {object} OptFetchChannelMessages
 * @property {string} [around]
 * @property {string} [before]
 * @property {string} [after]
 * @property {number} [limit]
 * @property {number} [revalidate]
 */

/**
 * Mengambil pesan dari channel tertentu.
 * @param {string} guildId - ID Guild Discord.
 * @param {string} channelId - ID Channel Discord.
 * @param {OptFetchChannelMessages} [opt={}] - Opsi pengambilan pesan.
 * @returns {Promise<object[]>} - Daftar pesan dalam channel.
 */
export async function fetchChannelMessages(guildId, channelId, opt = {}) {
	if (typeof guildId !== "string" || typeof channelId !== "string") {
		throw new TypeError("Parameter guildId dan channelId harus berupa string.");
	}

	await new Promise((resolve) => setTimeout(resolve, 150));

	const BOT_TOKEN = process.env.NEXT_PRIVATE_BOT_TOKEN;

	if (!BOT_TOKEN) {
		throw new Error("NEXT_PRIVATE_BOT_TOKEN tidak tersedia.");
	}

	try {
		/**
		 * @type {HeadersInit}
		 */
		const headers = {
			Accept: "application/json",
			Authorization: `Bot ${BOT_TOKEN}`,
			"Content-Type": "application/json",
		};

		const url = new URL(listUrlApi.channelMessage(channelId));
		Object.entries(opt).forEach(([key, value]) => {
			if (value !== undefined) url.searchParams.append(key, value);
		});

		const response = await fetch(url, { method: "GET", headers, next: { revalidate: opt.revalidate || 30 } });

		if (!response.ok) {
			console.error(`Error (Fetch Channel Message): ${response.status} - ${response.statusText}`);
			return [];
		}

		const data = await response.json();

		return data.map((message) => ({
			guildId,
			...message,
			author: {
				...message.author,
				avatar: convertAvatar(message.author),
				name: message.author.global_name || message.author.username || "Unknown",
			},
		}));
	} catch (error) {
		console.error("Failed to fetch channel messages:", error);
		return [];
	}
}

/**
 * @param {string} channelId
 * @returns {Promise<object[]>}
 */
export async function guildMessagePremier(channelId) {
	const guildId = process.env.NEXT_PUBLIC_GUILD_ID;
	return await fetchChannelMessages(guildId, channelId);
}
