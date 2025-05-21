import HomeClient from "@/components/pages/HomePage";
import { getChannelPremier } from "@/lib/discord/channel";
import { fetchAndFormatMentionsMessage } from "@/lib/discord/compile_message";
import { fetchUserDataByRoles } from "@/lib/discord/member";
import { statsCustomers, statsGuest } from "@/lib/list/list_stats";

async function getData() {
	const rolesData = [statsCustomers, statsGuest];
	const roles = await fetchUserDataByRoles(rolesData.map((item) => item.id));

	const rolesGuest = roles.filter((users) => users.roles.some((role) => role.id === statsGuest.id));
	const rolesCustomers = roles.filter((users) => users.roles.some((role) => role.id === statsCustomers.id));

	const formattedRoles = [
		{ ...statsGuest, members: rolesGuest, total: rolesGuest.length },
		{ ...statsCustomers, members: rolesCustomers, total: rolesCustomers.length },
	];

	const channelTicket = await getChannelPremier("1254993120383467561");
	const messages = await fetchAndFormatMentionsMessage("987706095780921444").then((items) =>
		items
			.sort(() => Math.random() - 0.5)
			.reverse()
			.slice(0, 10),
	);

	return { roles: formattedRoles, channelTicket, messages };
}

export default async function Page() {
	const { channelTicket, messages, roles } = await getData();

	return (
		<HomeClient
			rolesGuest={roles[0]}
			rolesCustomers={roles[1]}
			channelTicket={channelTicket}
			processedMessages={messages}
		/>
	);
}
