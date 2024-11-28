import { fetchGuildChannelById } from "@/lib/discord/get_channels";
import { fetchGuildData } from "@/lib/discord/get_guilds";
import { fetchChannelMessages } from "@/lib/discord/get_messages";
import { convertAvatar, decimalToHex } from "@/lib/discord/utils";
import { cn } from "@/lib/utils";
import Image from "next/image";

const patterns = {
  emoji: /<:([\w]+):(\d+)>|<a:([\w]+):(\d+)>/g,
  userMention: /<@!?(\d+)>/g,
  channelMention: /<#(\d+)>/g,
  roleMention: /<@&(\d+)>/g,
  specialMention: /<@(\d+)>/g,
};

const tagWrappers = {
  emoji: (id, name, url, size) =>
    `<emoji id="${id}" name="${name}" size="${size}">${url}</emoji>`,
  user: (id, name) => `<user id="${id}">@${name}</user>`,
  channel: (id, name) => `<channel id="${id}">#${name}</channel>`,
  role: (id, name, color) =>
    `<role id="${id}" color="${color}">@${name}</role>`,
  special: (tag) => `<specialTag>${tag}</specialTag>`,
};

const translatePatterns = {
  emoji: /<emoji.*?>(.*?)<\/emoji>/g,
  user: /<user.*?>(.*?)<\/user>/g,
  channel: /<channel.*?>(.*?)<\/channel>/g,
  role: /<role.*?>(.*?)<\/role>/g,
  specialTag: /<specialTag.*?>(.*?)<\/specialTag>/g,
};

/**
 * @param {string} channelId
 * @returns {Promise<processedMessages: any[]>}
 */
export async function fetchAndProcessMessages(channelId) {
  const rawMessages = await fetchChannelMessages(channelId);
  const guildData = await fetchGuildData(process.env.GUILD_ID);

  const processedMessages = [];

  for (const message of rawMessages.reverse()) {
    if (typeof message.author.bot === "boolean") continue;

    let content = message.content;

    // Process emojis
    content = content.replace(patterns.emoji, (match) => {
      const emojiId = match.match(/:(\d+)>/)?.[1];
      const emojiName = match.match(/:([\w]+):/)?.[1];
      const isAnimated = match.startsWith("<a");
      const emojiUrl = `https://cdn.discordapp.com/emojis/${emojiId}${isAnimated ? ".gif" : ".png"}`;
      const emojiSize = match === content.trim() ? 45 : 23;

      return tagWrappers.emoji(emojiId, emojiName, emojiUrl, emojiSize);
    });

    // Process user mentions
    content = content.replace(patterns.userMention, (match, userId) => {
      const mentionedUser = message.mentions.find(
        (mention) => mention.id === userId,
      );
      if (!mentionedUser) return match;

      mentionedUser.avatar = convertAvatar(mentionedUser);
      const name = mentionedUser.global_name ?? mentionedUser.username;
      return tagWrappers.user(userId, name);
    });

    // Process channel mentions
    const processChannels = async (regex, wrapper) => {
      const matches = [...content.matchAll(regex)];
      for (const match of matches) {
        const channelId = match[1];
        const channel = await fetchGuildChannelById(channelId);
        if (channel) {
          content = content.replace(match[0], wrapper(channelId, channel.name));
        }
      }
    };

    await processChannels(patterns.channelMention, tagWrappers.channel);

    // Process special mentions
    content = content.replace(patterns.specialMention, (match) =>
      tagWrappers.special(match),
    );

    // Process roles
    content = await Promise.all(
      [...content.matchAll(patterns.roleMention)].map(
        async ([match, roleId]) => {
          const role = guildData.roles.find((role) => role.id === roleId) || {
            id: roleId,
            name: roleId,
            color: "#FFFFFF",
          };
          const color = role.color ? `#${decimalToHex(role.color)}` : "#FFFFFF";
          return content.replace(
            match,
            tagWrappers.role(role.id, role.name, color),
          );
        },
      ),
    ).then(() => content);

    processedMessages.push({ ...message, content });
  }

  return processedMessages;
}

/**
 *
 * @param {string} content
 * @returns {JSX.Element[]}
 */
export function processContent(content) {
  /**
   * @type {JSX.Element[]}
   */
  const elements = [];
  let lastIndex = 0;

  // Handle `<emoji>`, `<user>`, and `<channel>` tags
  const regex = new RegExp(
    Object.values(translatePatterns)
      .map((pattern) => pattern.source)
      .join("|"),
    "g",
  );

  content.replace(
    regex,
    (
      match,
      emojiUrl,
      userName,
      channelName,
      roleName,
      specialTag,
      offset,
      ...groups
    ) => {
      if (offset > lastIndex) {
        elements.push(content.slice(lastIndex, offset));
      }
      lastIndex = offset + match.length;

      // Handle emoji
      if (emojiUrl) {
        const emojiName = match.match(/name="(.*?)"/)?.[1] || "emoji";
        const sizeEmoji = match.match(/size="(.*?)"/)?.[1] || 30;

        elements.push(
          <span key={offset}>
            <Image
              src={emojiUrl}
              alt={emojiName}
              width={sizeEmoji}
              height={sizeEmoji}
              unoptimized
              className="inline-block"
            />
          </span>,
        );
      }
      // Handle user mention
      else if (userName) {
        elements.push(
          <span key={offset} className="cursor-pointer text-blue-500">
            {userName}
          </span>,
        );
      }
      // Handle channel mention
      else if (channelName) {
        elements.push(
          <span key={offset} className="cursor-pointer text-green-400">
            {channelName}
          </span>,
        );
      }
      // Handle role mention
      else if (roleName) {
        const color = match.match(/color="(.*?)"/)?.[1] || "#FFFFFF";

        elements.push(
          <span
            key={offset}
            className={cn("cursor-pointer font-bold", `text-[${color}]`)}
          >
            {roleName}
          </span>,
        );
      }
      // Handler special tags
      else if (specialTag) {
        elements.push(
          <span key={offset} className="cursor-pointer text-blue-500">
            {specialTag}
          </span>,
        );
      }
    },
  );

  // Add remaining plain text
  if (lastIndex < content.length) {
    elements.push(content.slice(lastIndex));
  }

  return elements;
}
