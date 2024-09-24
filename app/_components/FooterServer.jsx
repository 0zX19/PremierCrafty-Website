"use server";

import FooterClient from "@/components/pages/Footer";
import { fetchBotData, fetchUserData } from "@/lib/discord/get_members";
import { CreateBy } from "@/lib/list_footer/list_create_by";
import { Ourbots } from "@/lib/list_ourbot";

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
  const { userBots, userCreators } = await getData();

  return <FooterClient userBot={userBots} userCreateBy={userCreators} />;
}
