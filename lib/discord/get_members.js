import { fetchGuildData } from "./get_guilds";
import { baseUrlAPI, convertAvatar } from "./utils";

/**
 * @param  {string[]} userIds
 * @returns {Promise<object[]>}
 */
async function fetchGuildMembers(isBot = null) {
  await new Promise((resolve) => setTimeout(resolve, 150));

  try {
    const GUILD_ID = process.env.GUILD_ID;
    const BOT_TOKEN = process.env.BOT_TOKEN;

    if (!GUILD_ID || !BOT_TOKEN) {
      throw new Error(
        "Environment variables GUILD_ID or BOT_TOKEN are missing.",
      );
    }

    const headers = {
      "Accept": "*/*",
      "Authorization": `Bot ${BOT_TOKEN}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(
      `${baseUrlAPI}/guilds/${GUILD_ID}/members?limit=1000`,
      {
        method: "GET",
        headers,
        next: { revalidate: 30 },
      },
    );

    if (!response.ok) {
      console.error(
        `Error (Fetch Guild Member): ${response.status} - ${response.statusText}`,
      );
      return [];
    }

    let guildMembers = await response.json();

    const guild = await fetchGuildData(GUILD_ID);

    if (isBot !== null) {
      guildMembers = guildMembers.filter((member) => member.user.bot === isBot);
    }

    return guildMembers.map((member) => {
      const { user } = member;

      const roles = guild.roles.filter((role) =>
        member.roles.includes(role.id),
      );

      /**
       * @type {string}
       */
      const avatarUrl = convertAvatar(user);

      return {
        ...member,
        roles,
        user: {
          ...user,
          avatar: avatarUrl,
          name: user.global_name || user.username || "Unknown",
        },
      };
    });
  } catch (error) {
    console.error("Failed to fetch guild members:", error);
    return [];
  }
}

/**
 * Mengambil data user berdasarkan array user ID.
 * @param {string[]} userIds
 * @param {boolean|null} [isBot] Filter user berdasarkan status bot
 * @returns {Promise<object[]>}
 */
export async function fetchUserData(userIds, isBot = null) {
  if (
    !Array.isArray(userIds) ||
    !userIds.every((id) => typeof id === "string")
  ) {
    throw new TypeError("Parameter harus berupa array string.");
  }

  const members = await fetchGuildMembers(isBot);
  const getUsers = members.filter((member) => userIds.includes(member.user.id));

  return getUsers;
}
/**
 * @param {string[]} roleIds
 * @param {Function} [dataMapper] Fungsi pemetaan data opsional
 * @returns {Promise<object[]>}
 */
export async function fetchUserDataByRoles(roleIds, isBot = null) {
  if (
    !Array.isArray(roleIds) ||
    !roleIds.every((id) => typeof id === "string")
  ) {
    throw new TypeError("Parameter harus berupa array string.");
  }

  const members = await fetchGuildMembers(isBot);

  const getUserByRoles = members.map((member) => {
    /**
     * @type {object[]}
     */
    const roles = member.roles.filter((role) => roleIds.includes(role.id));

    return {
      ...member,
      roles,
    };
  });

  return getUserByRoles;
}
