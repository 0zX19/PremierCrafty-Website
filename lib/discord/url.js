export const baseUrlAPI = "https://discord.com/api/v10";

export const listUrlApi = {
	/**
	 * @param {string} guildId
	 * @returns {URL}
	 */
	guild: (guildId) => new URL(`${baseUrlAPI}/guilds/${guildId}`),

	/**
	 * @param {string} guildId
	 * @returns {URL}
	 */
	guildMembers: (guildId) => new URL(`${baseUrlAPI}/guilds/${guildId}/members`),

	/**
	 * @param {string} channelId
	 * @returns {URL}
	 */
	channelMessage: (channelId) => new URL(`${baseUrlAPI}/channels/${channelId}/messages`),

	/**
	 * @param {string} channelId
	 * @returns {URL}
	 */
	channel: (channelId) => new URL(`${baseUrlAPI}/channels/${channelId}`),

	/**
	 * @param {string} emojiId
	 *
	 * @param {object} opt
	 * @param {boolean} [opt.isAnimated]
	 * @param {string} [opt.format]
	 * @returns {URL}
	 */
	emoji: (emojiId, opt) =>
		new URL(`https://cdn.discordapp.com/emojis/${emojiId}${opt.isAnimated ? ".gif" : `.${opt.format || "png"}`}`),
};
