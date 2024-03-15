import { getMemberByIds } from "../discord/getMemByIds";

export const CreateBy = [
  {
    id: "701546426135740426",
    link: "https://github.com/fandyajpo",
  },
  {
    id: "735195431927021728",
    link: "https://github.com/MomoPi-Dark",
  },
  {
    id: "795708124442918913",
    link: "https://github.com/0zX19",
  },
];

export async function getDataCreateBy(obj) {
  const dataMapped = (value, obj) => {
    if (!value || !obj) return null;

    const listDev = obj.find((x) => x.id === value.id);

    const avatar = `https://cdn.discordapp.com/avatars/${value.id}/${value.avatar}.jpg?size=512`;

    return {
      name: value.global_name || value.username,
      avatar: avatar,
      link: listDev.link,
    };
  };

  // Get user Bot
  const user = await getMemberByIds(...obj.map((x) => x.id)).then((res) =>
    res.map((value) => dataMapped(value, obj)),
  );
  return user;
}
