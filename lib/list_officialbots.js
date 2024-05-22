import { getMemberByIds } from "./discord/getMemByIds";

/**
 * @type {{ id: string; description: string, invite: string }[]}
 */
export const OfficialBots = [
  {
    id: "909383364555988993",
    description: "🌟 | Simple purpose bot",
    invite:
      "https://discord.com/oauth2/authorize?client_id=909383364555988993&permissions=1102733241409&scope=bot",
  },
  {
    id: "1092311221476266004",
    description:
      "some multipurpose that you can use for free, such as moderation, utility, NSFW and more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=1092311221476266004&permissions=2147483656&scope=bot",
  },
  {
    id: "833621782115778601",
    description: "Perfect Quality Music Bot.",
    invite:
      "https://discord.com/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
  },
];

export async function getDataBot(obj) {
  const dataMapped = (value, obj) => {
    if (!value || !obj) return null;

    const listDev = obj.find((x) => x.id === value.id);
    const avatar = `https://cdn.discordapp.com/avatars/${value.id}/${value.avatar}.jpg?size=512`;

    return {
      name: value.global_name || value.username,
      description: listDev.description,
      image: avatar,
      invite: listDev.invite,
    };
  };

  // Get user Bot
  const userBot2 = await getMemberByIds(...obj.map((x) => x.id))
    .then((x) => x.filter((y) => y.bot))
    .then((x) => x.map((y) => dataMapped(y, obj)));

  return userBot2;
}
