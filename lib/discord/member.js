import { fetchGuildData } from "./guild";
import { listUrlApi } from "./url";
import { convertAvatar } from "./utils";

/**
 * Mengambil daftar anggota guild.
 * @param {string} guildId - ID Guild.
 * @param {boolean} [isBot] - Filter hanya bot jika true.
 * @returns {Promise<object[]>} - Data anggota guild.
 */
async function fetchGuildMembers(guildId, isBot = false) {
	await new Promise((resolve) => setTimeout(resolve, 150));

	const BOT_TOKEN = process.env.NEXT_PRIVATE_BOT_TOKEN;
	if (!guildId || !BOT_TOKEN) {
		throw new Error("NEXT_PUBLIC_GUILD_ID atau NEXT_PRIVATE_BOT_TOKEN tidak tersedia.");
	}

	try {
		const headers = {
			Accept: "application/json",
			Authorization: `Bot ${BOT_TOKEN}`,
			"Content-Type": "application/json",
		};

		const url = new URL(listUrlApi.guildMembers(guildId));
		url.searchParams.append("limit", "1000");

		const response = await fetch(url, { method: "GET", headers, next: { revalidate: 30 } });
		if (!response.ok) {
			console.error(`Error (Fetch Guild Member): ${response.status} - ${response.statusText}`);
			return [];
		}

		let guildMembers = await response.json();
		const guild = await fetchGuildData(guildId);

		if (isBot) {
			guildMembers = guildMembers.filter((member) => member.user.bot);
		}

		return guildMembers.map((member) => {
			const { user, roles: memberRoles } = member;
			const roles = guild.roles.filter((role) => memberRoles.includes(role.id));

			return {
				...member,
				roles,
				user: { ...user, avatar: convertAvatar(user), name: user.global_name || user.username || "Unknown" },
			};
		});
	} catch (error) {
		console.error("Failed to fetch guild members:", error);
		return [];
	}
}

/**
 * Mengambil data user berdasarkan array user ID.
 * @param {string[]} userIds - Daftar ID pengguna.
 * @param {boolean} [isBot=false] - Filter user berdasarkan status bot.
 * @returns {Promise<object[]>} - Data pengguna.
 */
export async function fetchUserData(userIds, isBot = false) {
	if (!Array.isArray(userIds) || !userIds.every((id) => typeof id === "string")) {
		throw new TypeError("Parameter harus berupa array string.");
	}
	const members = await fetchGuildMembers(process.env.NEXT_PUBLIC_GUILD_ID, isBot);
	return members.filter((member) => userIds.includes(member.user.id));
}

/**
 * Mengambil data user berdasarkan role ID.
 * @param {string[]} roleIds - Daftar ID role.
 * @param {boolean} [isBot=null] - Filter user berdasarkan status bot.
 * @returns {Promise<object[]>} - Data pengguna berdasarkan role.
 */
export async function fetchUserDataByRoles(roleIds, isBot = null) {
	if (!Array.isArray(roleIds) || !roleIds.every((id) => typeof id === "string")) {
		throw new TypeError("Parameter harus berupa array string.");
	}

	const members = await fetchGuildMembers(process.env.NEXT_PUBLIC_GUILD_ID, isBot);
	return members.filter((member) => member.roles.some((role) => roleIds.includes(role.id)));
}
