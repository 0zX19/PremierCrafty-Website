"use server";

import FooterClient from "@/components/pages/Footer";
import { fetchGuildMembersByIds } from "@/lib/discord/get_members";
import { Ourbots } from "@/lib/list/list_ourbot";
import { CreateBy } from "@/lib/list_footer/list_create_by";

async function getData() {
  const users = await fetchGuildMembersByIds(
    [...Ourbots, ...CreateBy].map((item) => item.id),
  );

  const userBots = users
    .filter((user) => Ourbots.some((x) => x.id === user.user.id))
    .map((member) => {
      const data = Ourbots.find((item) => item.id === member.user.id);
      return {
        ...member.user,
        ...data,
      };
    });

  const userCreators = users
    .filter((user) => CreateBy.some((x) => x.id === user.user.id))
    .map((member) => {
      const data = CreateBy.find((item) => item.id === member.user.id);
      return {
        ...member.user,
        ...data,
      };
    });

  return { userBots, userCreators };
}

export default async function FooterServer() {
  const datas = await getData();
  return (
    <FooterClient userBot={datas.userBots} userCreateBy={datas.userCreators} />
  );
}
