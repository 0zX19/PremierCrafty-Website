import { getMemberByIds } from "./discord/getMemByIds";

/**
 * @type {{ id: string; description: string, invite: string }[]}
 */
const Ourbots = [
  {
    id: "812265633386987541",
    description: "Perfect Quality Music Bot.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
  },
  {
    id: "944291538542940203",
    description:
      " Haruka Music A Best Quality Music Bot with Best Music Features for Greater Experience",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=944291538542940203&permissions=2196884800&scope=bot%20applications.commands",
  },
  {
    id: "944291538542940203",
    description:
      "Haruka Multipurpose bot with 91 commands that can use for Music, Giveaways and Moderation, ETC.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=797688230869991456&permissions=1101725223184&scope=bot%20applications.commands",
  },
  {
    id: "1048836503054327848",
    description:
      "A High Quality music with 24/7 in voice channel.its support Apple Music,Deezer,Soundcloud,Spotify and much more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
  },
  {
    id: "1043097465236238377",
    description:
      "A High Quality music with 24/7 in voice channel.its support Apple Music,Deezer,Soundcloud,Spotify and much more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
  },
  {
    id: "1043099317801603112",
    description:
      "A High Quality music with 24/7 in voice channel.its support Apple Music,Deezer,Soundcloud,Spotify and much more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
  },
  {
    id: "1092311221476266004",
    description:
      "some multipurpose that you can use for free, such as moderation, utility, NSFW and more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=1092311221476266004&permissions=2147483656&scope=bot",
  },
  {
    id: "1019882909634666516",
    description: "Stable & Easy to Use Multipurpose Bot",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=1019882909634666516&permissions=1515015630199&scope=bot%20applications.commands",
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
  const userBot = await getMemberByIds(...obj.map((x) => x.id))
    .then((x) => x.filter((y) => y.bot))
    .then((x) => x.map((y) => dataMapped(y, obj)));

  return userBot;
}

export default Ourbots;
