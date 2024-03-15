export async function getMemberByIds(...userIds) {
  /**
   * @type {HeadersInit}
   */
  let headersList = {
    Accept: "*/*",
    "User-Agent": "Thunder Client (https://www.thunderclient.io)",
    Authorization: `Bot ${process.env.BOT_TOKEN}`,
  };

  const guildRoles = await fetch(
    "https://discord.com/api/v10/guilds/921023335356313600/members?limit=1000",
    {
      method: "GET",
      headers: headersList,
      next: { revalidate: 30 },
    },
  ).then((res) => res.json());

  return guildRoles
    .filter((x) => userIds.includes(x.user.id))
    .map(({ user }) => user);
}
