import HomeClient from "@/components/pages/HomePage";
import { fetchAndFormatMentionsMessage } from "@/lib/discord/fetch_and_change_message";
import { fetchGuildChannelById } from "@/lib/discord/get_channels";
import { fetchUserDataByRoles } from "@/lib/discord/get_members";
import { statsCustomers, statsGuest } from "@/lib/list/list_stats";

async function getData() {
  const rolesData = [statsCustomers, statsGuest];

  const roles = await fetchUserDataByRoles(rolesData.map((item) => item.id));

  const rolesGuestFilter = roles.filter((user) =>
    user.roles.some((role) => role.id === statsGuest.id),
  );

  const rolesGuest = {
    ...statsGuest,
    members: rolesGuestFilter,
    total: rolesGuestFilter.length,
  };

  const rolesCustomersFilter = roles.filter((user) =>
    user.roles.some((role) => role.id === statsCustomers.id),
  );
  const rolesCustomers = {
    ...statsCustomers,
    members: rolesCustomersFilter,
    total: rolesCustomersFilter.length,
  };

  const channelTicket = await fetchGuildChannelById("1254993120383467561");

  const getMessage = await fetchAndFormatMentionsMessage(
    "987706095780921444",
  ).then((item) => {
    return item
      .sort(() => Math.random() - 0.5)
      .reverse()
      .slice(0, 9);
  });

  return {
    rolesGuest,
    rolesCustomers,
    channelTicket,
    messages: getMessage,
  };
}

export default async function Page() {
  const { rolesCustomers, rolesGuest, channelTicket, messages } =
    await getData();

  return (
    <HomeClient
      rolesCustomers={rolesCustomers}
      rolesGuest={rolesGuest}
      channelTicket={channelTicket}
      processedMessages={messages}
    />
  );
}
