import { baseUrlAPI } from "./utils";

/**
 *
 * @param {string} guildId
 * @returns {Promise<object[]>}
 */
export async function fetchGuildData(guildId) {
  if (typeof guildId !== "string") {
    throw new TypeError("Parameter harus berupa string.");
  }

  await new Promise((resolve) => setTimeout(resolve, 150));

  try {
    const BOT_TOKEN = process.env.BOT_TOKEN;

    if (!BOT_TOKEN) {
      throw new Error("Environment variable BOT_TOKEN is missing.");
    }

    /**
     * @type {HeadersInit}
     */
    const headers = {
      "Accept": "*/*",
      "Authorization": `Bot ${BOT_TOKEN}`,
      "cache": "only-if-cached",
      "Content-Type": "application/json",
    };

    const response = await fetch(`${baseUrlAPI}/guilds/${guildId}`, {
      method: "GET",
      headers,
      next: { revalidate: 30 },
    });

    if (!response.ok) {
      console.error(
        `Error (Fetch Guild): ${response.status} - ${response.statusText}`,
      );
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch guild:", error);
    return null;
  }
}

export const fetchGuildServer = () => {
  const guildId = process.env.GUILD_ID;
  return fetchGuildData(guildId);
};
