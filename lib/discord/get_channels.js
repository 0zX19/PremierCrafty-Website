/**
 * @param  {string} channelId
 * @returns {Promise<object>}
 */
export async function fetchGuildChannelById(channelId) {
  if (typeof channelId !== "string") {
    throw new TypeError("Parameter harus berupa string.");
  }

  try {
    const headers = {
      Accept: "*/*",
      Authorization: `Bot ${process.env.BOT_TOKEN}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(
      `https://discord.com/api/v10/channels/${channelId}`,
      {
        method: "GET",
        headers,
        next: { revalidate: 30 },
      },
    );

    if (!response.ok) {
      console.error(`Error: ${response.status} - ${response.statusText}`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch channel:", error);
    return null;
  }
}
