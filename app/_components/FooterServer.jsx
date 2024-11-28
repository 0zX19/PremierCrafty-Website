"use server";

import FooterClient from "@/components/pages/Footer";
import { fetchBotData, fetchUserData } from "@/lib/discord/get_members";
import { Ourbots } from "@/lib/list/list_ourbot";
import { CreateBy } from "@/lib/list_footer/list_create_by";

/**
 *
 * @param {object[]} dataList
 * @param {(userIds: string[], dataMapper?: ((mapped: object) => object) | undefined) => Promise<object[]>} fetchData
 * @returns
 */
async function fetchUsers(dataList, fetchData) {
  const ids = dataList.map((item) => item.id);
  const members = await fetchData(ids);
  return members.map((member) => {
    const userData = dataList.find((item) => item.id === member.user.id);
    return {
      ...member.user,
      ...userData,
    };
  });
}

async function getData() {
  const userBots = await fetchUsers(Ourbots, fetchBotData);
  const userCreators = await fetchUsers(CreateBy, fetchUserData);
  return { userBots, userCreators };
}

export default async function FooterServer() {
  const datas = await getData();
  return (
    <FooterClient userBot={datas.userBots} userCreateBy={datas.userCreators} />
  );
}
