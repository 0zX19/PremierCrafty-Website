const GUILD_ID = process.env.GUILD_ID;

/**
 * @param  {string[]} userIds
 * @returns {Promise<object[]>}
 */
export async function fetchGuildMembersByIds(userIds) {
  if (
    !Array.isArray(userIds) ||
    !userIds.every((id) => typeof id === "string")
  ) {
    throw new TypeError("Parameter harus berupa array string.");
  }

  try {
    const GUILD_ID = process.env.GUILD_ID;
    const BOT_TOKEN = process.env.BOT_TOKEN;

    if (!GUILD_ID || !BOT_TOKEN) {
      throw new Error(
        "Environment variables GUILD_ID or BOT_TOKEN are missing.",
      );
    }

    const headers = {
      Accept: "*/*",
      Authorization: `Bot ${BOT_TOKEN}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(
      `https://discord.com/api/v10/guilds/${GUILD_ID}/members?limit=1000`,
      {
        method: "GET",
        headers,
        next: { revalidate: 30 },
      },
    );

    if (!response.ok) {
      console.error(`Error: ${response.status} - ${response.statusText}`);
      return [];
    }

    const guildMembers = await response.json();

    return guildMembers.filter(
      (member) =>
        userIds.includes(member.user.id) ||
        member.roles.some((roleId) => userIds.includes(roleId)),
    );
  } catch (error) {
    console.error("Failed to fetch guild members:", error);
    return [];
  }
}

/**
 * @param {object} memberData
 * @returns {object}
 */
const mapMemberData = (memberData) => {
  if (!memberData) return null;

  const { user } = memberData;
  const avatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}?size=512`;

  return {
    ...memberData,
    user: {
      ...user,
      avatar: avatarUrl,
      name: user.global_name || user.username || "Unknown",
    },
  };
};

/**
 * @param {string[]} userIds
 * @param {(mapped: object) => object} [dataMapper]
 * @returns {Promise<object[]>}
 */
export async function fetchBotData(userIds, dataMapper = mapMemberData) {
  const members = await fetchGuildMembersByIds(userIds);
  return members.filter((member) => member.user.bot).map(dataMapper);
}

/**
 * Mengambil data user (bukan bot) berdasarkan array user ID.
 * @param {string[]} userIds
 * @param {Function} [dataMapper] Fungsi pemetaan data opsional
 * @returns {Promise<object[]>}
 */
export async function fetchUserData(userIds, dataMapper = mapMemberData) {
  const members = await fetchGuildMembersByIds(userIds);
  return members.filter((member) => !member.user.bot).map(dataMapper);
}
