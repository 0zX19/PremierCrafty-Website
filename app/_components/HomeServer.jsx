"use server";

import HomeClient from "@/components/pages/HomePage";
import { fetchAndProcessMessages } from "@/lib/discord/fetch_and_change_message";
import { fetchGuildChannelById } from "@/lib/discord/get_channels";
import { fetchGuildMembersByIds } from "@/lib/discord/get_members";
import { statsCustomers, statsGuest } from "@/lib/list/list_stats";

async function getData() {
  const rolesGuest = await fetchGuildMembersByIds([statsGuest.id])
    .then((members) => {
      return { ...statsGuest, member: members, total: members.length };
    })
    .catch((error) => {
      console.error("Failed to fetch guild members:", error);
      return [];
    });

  const rolesCustomers = await fetchGuildMembersByIds([statsCustomers.id])
    .then((members) => {
      return { ...statsCustomers, member: members, total: members.length };
    })
    .catch((error) => {
      console.error("Failed to fetch guild members:", error);
      return [];
    });

  const channelTicket = await fetchGuildChannelById("1254993120383467561");
  const processedMessages = await fetchAndProcessMessages("987706095780921444")
    .then((item) => {
      return item
        .sort(() => Math.random() - 0.5)
        .reverse()
        .slice(0, 9);
    })
    .catch((error) => {
      console.error("Failed to fetch messages:", error);
      return [];
    });

  return {
    rolesGuest,
    rolesCustomers,
    channelTicket,
    processedMessages,
  };
}

export default async function HomeServer() {
  const { rolesCustomers, rolesGuest, channelTicket, processedMessages } =
    await getData();

  return (
    <HomeClient
      rolesCustomers={rolesCustomers}
      rolesGuest={rolesGuest}
      channelTicket={channelTicket}
      processedMessages={processedMessages}
    />
  );
}
