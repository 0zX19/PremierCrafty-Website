const guildId = "921023335356313600";
const limit = "1000";

/**
 * @param  {string[]} userIds
 * @returns {Promise<object[]>}
 */
export async function getMemberByIds(userIds) {
  if (
    !Array.isArray(userIds) ||
    !userIds.every((item) => typeof item === "string")
  ) {
    throw new TypeError(
      "Parameter obj harus berupa array dari string dan tidak boleh ada array di dalamnya.",
    );
  }

  /**
   * @type {HeadersInit}
   */
  let headersList = {
    Accept: "*/*",
    Authorization: `Bot ${process.env.BOT_TOKEN}`,
  };

  try {
    const response = await fetch(
      `https://discord.com/api/v10/guilds/${guildId}/members?limit=1000`,
      {
        method: "GET",
        headers: headersList,
        next: { revalidate: 30 },
      },
    );

    if (!response.ok) {
      if (process.env.NODE_ENV === "development")
        console.error(`Error: ${response.status} - ${response.statusText}`);
      return [];
    }

    const guildMembers = await response.json();

    return guildMembers.filter(
      (member) =>
        userIds.includes(member.user.id) ||
        userIds.some((y) => member.roles.includes(y)),
    );
  } catch (error) {
    if (process.env.NODE_ENV === "development")
      console.error("Failed to fetch guild members:", error);
    return [];
  }
}

export const dataMapped = (value) => {
  if (!value) return null;

  const user = value.user;

  const avatar = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}?size=512`;

  const userData = {
    ...user,
    avatar: avatar,
    name: user.global_name || user.username || "Unknown",
  };

  const member = {
    ...value,
    user: userData,
  };

  return member;
};

/**
 * @param {string[]} obj
 * @param {(value,obj)=>any} dMapped
 * @returns {Promise<object[]>}
 */
export async function getDataBot(obj, dMapped) {
  return await getMemberByIds(obj)
    .then((members) => members.filter((member) => member.user.bot))
    .then((members) => members.map(dMapped ? dMapped : dataMapped));
}

/**
 * @param {object[]} obj
 * @param {(value,obj)=>any} dMapped
 * @returns {Promise<object[]>}
 */
export async function getDataUser(obj, dMapped) {
  return await getMemberByIds(obj)
    .then((members) => members.filter((member) => !member.user.bot))
    .then((members) => members.map(dMapped ? dMapped : dataMapped));
}
