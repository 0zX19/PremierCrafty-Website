"use server";

import HomeClient from "@/components/pages/HomePage";
import { getMemberByIds } from "@/lib/discord/getMemByIds";
import { statsCustomers, statsGuest } from "@/lib/list_stats";

async function getData() {
  const rolesGuest = await getMemberByIds([statsGuest.id]).then((members) => {
    return { ...statsGuest, member: members, total: members.length };
  });

  const rolesCustomers = await getMemberByIds([statsCustomers.id]).then(
    (members) => {
      return { ...statsCustomers, member: members, total: members.length };
    },
  );

  return { rolesGuest, rolesCustomers };
}

export default async function HomeServer() {
  const { rolesCustomers, rolesGuest } = await getData();
  return <HomeClient rolesCustomers={rolesCustomers} rolesGuest={rolesGuest} />;
}
