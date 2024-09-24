"use server";

import HomeClient from "@/components/pages/HomePage";
import { fetchGuildChannelById } from "@/lib/discord/get_channels";
import { fetchGuildMembersByIds } from "@/lib/discord/get_members";
import { statsCustomers, statsGuest } from "@/lib/list_stats";

async function getData() {
  const rolesGuest = await fetchGuildMembersByIds([statsGuest.id]).then(
    (members) => {
      return { ...statsGuest, member: members, total: members.length };
    },
  );

  const rolesCustomers = await fetchGuildMembersByIds([statsCustomers.id]).then(
    (members) => {
      return { ...statsCustomers, member: members, total: members.length };
    },
  );

  const channelTicket = await fetchGuildChannelById("1254993120383467561");

  return { rolesGuest, rolesCustomers, channelTicket };
}

export default async function HomeServer() {
  const { rolesCustomers, rolesGuest, channelTicket } = await getData();
  return (
    <HomeClient
      rolesCustomers={rolesCustomers}
      rolesGuest={rolesGuest}
      channelTicket={channelTicket}
    />
  );
}
