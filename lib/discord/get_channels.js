import { baseUrlAPI } from "./utils";

/**
 * @param  {string} channelId
 * @returns {Promise<object>}
 */
export async function fetchGuildChannelById(channelId) {
  if (typeof channelId !== "string") {
    throw new TypeError("Parameter harus berupa string.");
  }

  await new Promise((resolve) => setTimeout(resolve, 150));

  try {
    const BOT_TOKEN = process.env.BOT_TOKEN;
    const GUILD_ID = process.env.GUILD_ID;

    if (!GUILD_ID || !BOT_TOKEN) {
      throw new Error(
        "Environment variables GUILD_ID or BOT_TOKEN are missing.",
      );
    }

    /**
     * @type {HeadersInit}
     */
    const headers = {
      "Accept": "*/*",
      "Authorization": `Bot ${BOT_TOKEN}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(`${baseUrlAPI}/channels/${channelId}`, {
      method: "GET",
      headers,
      next: { revalidate: 30 },
    });

    if (!response.ok) {
      console.error(
        `Error (Fetch Guild Channel): ${response.status} - ${response.statusText}`,
      );
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch channel:", error);
    return null;
  }
}
