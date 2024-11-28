import { fetchUserData } from "./get_members";
import { baseUrlAPI, convertAvatar } from "./utils";

/**
 * @param  {string} channelsIds
 * @returns {Promise<object[]>}
 */
export async function fetchChannelMessages(channelId) {
  await new Promise((resolve) => setTimeout(resolve, 200));

  if (typeof channelId !== "string") {
    throw new TypeError("Parameter harus berupa string.");
  }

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
      Accept: "*/*",
      Authorization: `Bot ${BOT_TOKEN}`,
      "Content-Type": "multipart/form-data",
    };

    const response = await fetch(
      `${baseUrlAPI}/channels/${channelId}/messages`,
      {
        method: "GET",
        headers,
        next: { revalidate: 30 },
      },
    );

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

      const dataRoles = [];

      const getUser = await fetchUserData([author.id]);
      for (const user of getUser) {
        dataRoles.push(...user.roles);
      }

      return {
        ...message,
        author: {
          ...author,
          avatar: convertAvatar(author),
          roles: dataRoles,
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
