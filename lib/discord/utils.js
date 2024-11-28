export const baseUrlAPI = "https://discord.com/api/v10";

/**
 *
 * @param {object} user
 * @param {number} size
 * @returns {string}
 */
export function convertAvatar(user, size = 512) {
  const randomDefaultAvatar = Math.floor(Math.random() * 5) + 1;

  return user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${user.avatar.startsWith("a_") ? "gif" : "png"}?size=${size}`
    : `https://cdn.discordapp.com/embed/avatars/${randomDefaultAvatar}.png`;
}

/**
 *
 * @param {number} decimal
 * @returns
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
