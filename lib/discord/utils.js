/**
 * @typedef {object} Author
 * @property {string} avatar
 * @property {string} id
 */

/**
 * @param {Author} author
 * @param {number} size
 * @returns {string}
 */
export function convertAvatar(author, size = 512) {
	const randomDefaultAvatar = Math.floor(Math.random() * 5) + 1;

	const defaultAvatar = new URL(`https://cdn.discordapp.com/embed/avatars/${randomDefaultAvatar}.png`);
	defaultAvatar.searchParams.set("size", size);

	const isGif = author.avatar?.startsWith("a_") ? "gif" : "png";

	const userAvatar = new URL(`https://cdn.discordapp.com/avatars/${author.id}/${author.avatar}.${isGif}`);
	userAvatar.searchParams.set("size", size);

	return author.avatar ? userAvatar.href : defaultAvatar.href;
}

/**
 * @param {number} decimal
 * @returns {string}
 */
export function decimalToHex(decimal) {
	if (decimal === 0) return "0";

	let hexValue = "";

	while (decimal > 0) {
		let remainder = decimal % 16;
		hexValue = remainder.toString(16).toUpperCase() + hexValue;
		decimal = Math.floor(decimal / 16);
	}

	return hexValue;
}
