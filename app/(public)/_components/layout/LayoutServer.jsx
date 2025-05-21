"use server";

import { fetchUserData } from "@/lib/discord/member";
import { Ourbots } from "@/lib/list/list_ourbot";
import { Owner } from "@/lib/list/list_ourteam";
import { CreateBy } from "@/lib/list_footer/list_create_by";
import LayoutClientServer from "./LayoutClient";

export async function getData() {
	const users = await fetchUserData([...Ourbots, ...CreateBy, ...Owner].map((user) => user.id));

	const userBots = users
		.filter((user) => Ourbots.some((x) => x.id === user.user.id))
		.map((member) => {
			const data = Ourbots.find((item) => item.id === member.user.id);
			return { ...member.user, ...data };
		});

	const userCreators = users
		.filter((member) => CreateBy.some((x) => x.id === member.user.id))
		.map((member) => {
			const data = CreateBy.find((item) => item.id === member.user.id);

			return { ...member.user, ...data };
		});

	const userMer = users.find((user) => Owner.some((x) => x.id === user.user.id));

	return { userMer: userMer?.user, footer: { userBots, userCreators } };
}

/**
 * @param {object} param
 * @param {React.JSX.Element} [param.children]
 * @returns {React.JSX.Element}
 */
export default async function LayoutServer({ children }) {
	const { footer, userMer } = await getData();

	return (
		<LayoutClientServer userMer={userMer} footer={footer}>
			{children}
		</LayoutClientServer>
	);
}
