import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { fetchGuildChannelById } from "@/lib/discord/channel";
import { fetchGuildData } from "@/lib/discord/guild";
import { guildMessagePremier } from "@/lib/discord/message";
import { decimalToHex } from "@/lib/discord/utils";
import Image from "next/image";
import Link from "next/link";
import { listUrlApi } from "./url";

const patterns = {
	emoji: /<a?:([\w]+):([0-9]+)>/g,
	userMention: /<@!?([0-9]+)>/g,
	channelMention: /<#([0-9]+)>/g,
	roleMention: /<@&([0-9]+)>/g,
	specialRole: /(@everyone|@here)/g,
};

const tagWrappers = {
	emoji: (id, name, url, size) => `<emoji id="${id}" name="${name}" size="${size}">${url}</emoji>`,
	user: (id, name) => `<user id="${id}" username="${name}">@${name}</user>`,
	channel: (id, name) => `<channel id="${id}" name="${name}">#${name}</channel>`,
	role: (id, name, color) => `<role id="${id}" color="${color}" roleName="${name}">@${name}</role>`,
	specialRole: (tag) => `<specialRole roleName="${tag.replace("@", "")}">${tag}</specialRole>`,
};

const translatePatterns = {
	emoji: /<emoji.*?>(.*?)<\/emoji>/g,
	user: /<user.*?>(.*?)<\/user>/g,
	channel: /<channel.*?>(.*?)<\/channel>/g,
	role: /<role.*?>(.*?)<\/role>/g,
	specialTag: /<specialTag.*?>(.*?)<\/specialTag>/g,
};

export async function fetchAndFormatMentionsMessage(channelId, opt = {}) {
	const rawMessages = await guildMessagePremier(channelId, opt);
	const guildData = await fetchGuildData(process.env.NEXT_PUBLIC_GUILD_ID);

	return rawMessages.reverse().reduce(async (accPromise, message) => {
		const acc = await accPromise;
		if (message.author.bot) return acc;

		message.author.name = message.author.global_name?.includes(message.author.username)
			? "Anonymous"
			: message.author.global_name || message.author.username;

		let content = message.content;

		content = content.replace(patterns.emoji, (_, name, id) =>
			tagWrappers.emoji(id, name, listUrlApi.emoji(id, _.startsWith("<a")), _.trim() === content ? 45 : 20),
		);

		content = content.replace(patterns.userMention, (match, userId) => {
			const mentionedUser = message.mentions.find((m) => m.id === userId);
			return mentionedUser ? tagWrappers.user(userId, mentionedUser.global_name || mentionedUser.username) : match;
		});

		for (const role of ["@everyone", "@here"]) {
			content = content.replace(role, tagWrappers.specialRole(role));
		}

		content = await content.replace(patterns.channelMention, async (_, id) => {
			const channel = await fetchGuildChannelById(id);
			return channel ? tagWrappers.channel(id, channel.name) : _;
		});

		content = await content.replace(patterns.roleMention, async (_, id) => {
			const role = guildData.roles.find((r) => r.id === id) || { id, name: id, color: "#FFFFFF" };
			return tagWrappers.role(role.id, role.name, `#${decimalToHex(role.color)}`);
		});

		acc.push({ ...message, content });
		return acc;
	}, Promise.resolve([]));
}

/**
 * @param {string} content
 * @returns {React.ReactElement[]}
 */
export function processContentMentions(content) {
	const elements = [];
	let lastIndex = 0;

	// Handle `<emoji>`, `<user>`, and `<channel>` tags
	const regex = new RegExp(
		Object.values(translatePatterns)
			.map((pattern) => pattern.source)
			.join("|"),
		"g",
	);

	content.replaceAll(regex, (match, emoji, user, channel, role, specialRole, offset) => {
		if (offset > lastIndex) elements.push(content.slice(lastIndex, offset));
		lastIndex = offset + match.length;

		// Handle emoji
		if (emoji) {
			const emojiName = match.match(/name="(.*?)"/)?.[1] || "emoji";
			const sizeEmoji = match.match(/size="(.*?)"/)?.[1] || 30;

			const urlEmoji = new URL(emoji);
			urlEmoji.searchParams.set("size", "1024");

			elements.push(
				<span key={offset}>
					<Image
						src={urlEmoji.href}
						alt={emojiName}
						width={sizeEmoji}
						height={sizeEmoji}
						unoptimized
						loading="lazy"
						className="inline-block align-middle"
					/>
				</span>,
			);
		}
		// Handle user mention
		else if (user) {
			const username = match.match(/username="(.*?)"/)?.[1] || user.replace("@", "");
			const id = match.match(/id="(.*?)"/)?.[1] || null;
			const herf = id ? `https://discord.com/users/${id}` : "#";

			elements.push(
				<Link href={herf} key={offset} target="_blank" rel="noreferrer noopener">
					<Tooltip>
						<TooltipTrigger>
							<span
								style={{
									color: "#FFFFFF",
									backgroundColor: "#3c4270",
									padding: "0.1rem 0.4rem",
									borderRadius: "0.25rem",
								}}
								className="cursor-pointer"
							>
								{user}
							</span>
						</TooltipTrigger>
						<TooltipContent>
							<span className="text-sm">{username}</span>
						</TooltipContent>
					</Tooltip>
				</Link>,
			);
		}
		// Handle channel mention
		else if (channel) {
			const channelname = match.match(/name="(.*?)"/)?.[1] || channel.replace("#", "");

			elements.push(
				<Tooltip>
					<TooltipTrigger>
						<span
							style={{
								color: "#FFFFFF",
								backgroundColor: "#3c4270",
								padding: "0.1rem 0.4rem",
								borderRadius: "0.25rem",
							}}
							className="cursor-pointer"
						>
							{channel}
						</span>
					</TooltipTrigger>
					<TooltipContent>
						<span className="text-sm">{channelname}</span>
					</TooltipContent>
				</Tooltip>,
			);
		}
		// Handle role mention
		else if (role) {
			const color = match.match(/color="(.*?)"/)?.[1] || "#FFFFFF";
			const rolename = match.match(/roleName="(.*?)"/)?.[1] || role.replace("@", "");

			elements.push(
				<Tooltip key={offset} content={rolename} animation="shift-away" arrow={true} className="cursor-pointer">
					<TooltipTrigger>
						<span
							style={{ color: color, backgroundColor: color + "1A", padding: "0.1rem 0.4rem", borderRadius: "0.25rem" }}
							className={cn("cursor-pointer")}
						>
							{role}
						</span>
					</TooltipTrigger>
					<TooltipContent>
						<span className="text-sm">{rolename}</span>
					</TooltipContent>
				</Tooltip>,
			);
		}
		// Handle special role mention
		else if (specialRole) {
			const rolename = match.match(/roleName="(.*?)"/)?.[1] || role.replace("@", "");

			elements.push(
				<Tooltip key={offset} content={rolename} animation="shift-away" arrow={true}>
					<TooltipTrigger>
						<span
							style={{
								color: "#FFFFFF",
								backgroundColor: "#3c4270",
								padding: "0.1rem 0.4rem",
								borderRadius: "0.25rem",
							}}
							className="cursor-pointer"
						>
							{specialRole}
						</span>
					</TooltipTrigger>

					<TooltipContent>
						<span className="text-sm">{rolename}</span>
					</TooltipContent>
				</Tooltip>,
			);
		}
	});

	if (lastIndex < content.length) elements.push(content.slice(lastIndex));
	return elements;
}
