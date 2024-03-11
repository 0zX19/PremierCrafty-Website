export function webhookBody({ first_name, last_name, email, message }) {
  const fullname = `${first_name} ${last_name}`;

  const profileUser = {
    name: fullname,
    avatar:
      "https://cdn.discordapp.com/attachments/922681442885054565/1216455230317662388/discord-avatar-512-M4TQB.png?ex=66007337&is=65edfe37&hm=f6c60022631f6815d1eba41955da3d5ba41b89b216064c8e824a46f3dc100db4&",
  };

  const fields = [
    {
      name: "Full Name",
      value: fullname,
      inline: true,
    },
    {
      name: "Email",
      value: email,
      inline: true,
    },
    {
      name: "Discord Username",
      value: discord_username,
      inline: true,
    },
    {
      name: "Message",
      value: message,
      inline: false,
    },
  ];

  const body = {
    username: "Cathy Bot",
    avatar_url:
      "https://media.discordapp.net/attachments/922681442885054565/1208951265720274984/cattyyy.png?ex=6600d61a&is=65ee611a&hm=181483f56c2528c0725d93290c6edbd680f714e48dfeeb7ab466d64ca9553503&=&format=webp&quality=lossless&width=314&height=314",
    content:
      "`Ping!🚨`||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​|| _ _ _ _ _ _",
    // <@&921035965139652679>
    embeds: [
      {
        color: 15258703,
        author: {
          name: profileUser.name,
          icon_url: profileUser.avatar,
        },
        fields: fields,
        title: "新しいメッセージがあります!!",
        url: "https://google.com/",
        footer: {
          text: profileUser.name,
        },
      },
    ],
  };

  return body;
}
