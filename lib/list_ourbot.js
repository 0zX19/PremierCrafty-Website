/**
 * @type {{ name: string, description: string, image: string, invite: string }[]}
 */
const bots = [
  {
    name: "Amberna",
    description: "Perfect Quality Music Bot.",
    image: "/img/amberna.png",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
  },
  {
    name: "Haruka Music",
    description:
      " Haruka Music A Best Quality Music Bot with Best Music Features for Greater Experience",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=944291538542940203&permissions=2196884800&scope=bot%20applications.commands",
    image: "/img/haruka.png",
  },
  {
    name: "Haruka",
    description:
      "Haruka Multipurpose bot with 91 commands that can use for Music, Giveaways and Moderation, ETC.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=797688230869991456&permissions=1101725223184&scope=bot%20applications.commands",
    image: "/img/haruka.png",
  },
  {
    name: "Music Station 🎧",
    description:
      "A High Quality music with 24/7 in voice channel.its support Apple Music,Deezer,Soundcloud,Spotify and much more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
    image: "/img/musicstation.png",
  },
  {
    name: "Music Station 1",
    description:
      "A High Quality music with 24/7 in voice channel.its support Apple Music,Deezer,Soundcloud,Spotify and much more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
    image: "/img/musicstation1.png",
  },
  {
    name: "Music Station 2",
    description:
      "A High Quality music with 24/7 in voice channel.its support Apple Music,Deezer,Soundcloud,Spotify and much more.",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot",
    image: "/img/musicstation2.png",
  },
  {
    name: "Erina",
    description:
      "some multipurpose that you can use for free, such as moderation, utility, NSFW and more.",
    image: "/img/erina.png",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=1092311221476266004&permissions=2147483656&scope=bot",
  },
  {
    name: "Callista",
    description: "Stable & Easy to Use Multipurpose Bot",
    image: "/img/callista.png",
    invite:
      "https://discord.com/api/oauth2/authorize?client_id=1019882909634666516&permissions=1515015630199&scope=bot%20applications.commands",
  },
];

const botsFilter = bots.map((bot) => {
  const name = bot?.name ? bot.name : "Unknown";
  const description = bot?.description ? bot.description : "Unknown";
  const image = bot?.image
    ? bot.image
    : "https://media.discordapp.net/attachments/923300021879849020/1212223033113186364/5666-nothing-was-found.png?ex=65f10dad&is=65de98ad&hm=2f158379d6f3c0856389c6b2126ab7cf8bd28d56c5006d9c6c33852b4b31a9d3&=&format=webp&quality=lossless&width=1000&height=1000";
  const link = bot?.invite ? bot.invite : "";

  return {
    name,
    description,
    image,
    invite: link,
  };
});

export default botsFilter;
