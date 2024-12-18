import { baseUrlAPI, convertAvatar } from "./utils";

/**
 * @typedef {{around?:string;before?:string;after?:string;limit?:number}} OptFetchChannelMessages
 *
 * @param  {string} channelsIds
 * @param {OptFetchChannelMessages} opt
 * @returns {Promise<object[]>}
 */
export async function fetchChannelMessages(channelId, opt = {}) {
  if (typeof channelId !== "string") {
    throw new TypeError("Parameter harus berupa string.");
  }

  await new Promise((resolve) => setTimeout(resolve, 150));

  try {
    const GUILD_ID = process.env.GUILD_ID;
    const BOT_TOKEN = process.env.BOT_TOKEN;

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

    let url = `${baseUrlAPI}/channels/${channelId}/messages`;
    if (opt.around || opt.before || opt.after || opt.limit) {
      url += "?" + new URLSearchParams(opt);
    }

    const response = await fetch(url, {
      method: "GET",
      headers,
      next: { revalidate: 30 },
    });

    if (!response.ok) {
      console.error(
        `Error (Fetch Channel Message): ${response.status} - ${response.statusText}`,
      );
      return null;
    }

    /**
     * @type {object[]}
     */
    const data = await response.json();

    const dataMessages = data.map(async (message) => {
      const author = message.author;

      return {
        ...message,
        author: {
          ...author,
          avatar: convertAvatar(author),
          name: author.global_name || author.username,
        },
      };
    });

    const result = await Promise.all(dataMessages);

    return result;
  } catch (error) {
    console.error("Failed to fetch guild members:", error);
    return [];
  }
}
