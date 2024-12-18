import { fetchGuildChannelById } from "@/lib/discord/get_channels";
import { fetchGuildData } from "@/lib/discord/get_guilds";
import { fetchChannelMessages } from "@/lib/discord/get_messages";
import { convertAvatar, decimalToHex } from "@/lib/discord/utils";
import { cn } from "@/lib/utils";
import Tippy from "@tippyjs/react";
import Image from "next/image";

const patterns = {
  emoji: /<:([\w]+):(\d+)>|<a:([\w]+):(\d+)>/g,
  userMention: /<[@|@!]?(\d+)>/g,
  channelMention: /<#(\d+)>/g,
  roleMention: /<@&(\d+)>/g,
  specialMention: /<@(\d+)>/g,
};

const tagWrappers = {
  emoji: (id, name, url, size) =>
    `<emoji id="${id}" name="${name}" size="${size}">${url}</emoji>`,
  user: (id, name) => `<user id="${id}" username="${name}">@${name}</user>`,
  channel: (id, name) =>
    `<channel id="${id}" name="${name}">#${name}</channel>`,
  role: (id, name, color) =>
    `<role id="${id}" color="${color}" roleName=${name}>@${name}</role>`,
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
 * @param {{around?:string;before?:string;after?:string;limit?:number}} opt
 * @returns {Promise<processedMessages: object[]>}
 */
export async function fetchAndFormatMentionsMessage(channelId, opt = {}) {
  const rawMessages = await fetchChannelMessages(channelId, opt);
  const guildData = await fetchGuildData(process.env.GUILD_ID);

  const processedMessages = [];

  for (const message of rawMessages.reverse()) {
    if (typeof message.author.bot === "boolean") continue;

    /**
     * @type {string}
     */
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
    const processRoles = async (regex, wrapper) => {
      const matches = [...content.matchAll(regex)];
      for (const match of matches) {
        const roleId = match[1];
        const role = {
          id: roleId,
          name: roleId,
          color: "#FFFFFF",
          ...guildData.roles.find((role) => role.id === roleId),
        };
        const color = `#${decimalToHex(role.color)}`;
        content = content.replace(match[0], wrapper(role.id, role.name, color));
      }
    };

    await processRoles(patterns.roleMention, tagWrappers.role);

    processedMessages.push({ ...message, content });
  }

  return processedMessages;
}

/**
 *
 * @param {string} content
 * @returns {JSX.Element[]}
 */
export function processContentMentions(content) {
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
              priority
              className="inline-block align-middle"
            />
          </span>,
        );
      }
      // Handle user mention
      else if (userName) {
        const username =
          match.match(/username="(.*?)"/)?.[1] || userName.replace("@", "");

        elements.push(
          <Tippy
            key={offset}
            content={username}
            animation="shift-away"
            arrow={true}
          >
            <span
              style={{
                color: "#FFFFFF",
                backgroundColor: "#3c4270",
                padding: "0.1rem 0.4rem",
                borderRadius: "0.25rem",
              }}
              className="cursor-pointer"
            >
              {userName}
            </span>
          </Tippy>,
        );
      }
      // Handle channel mention
      else if (channelName) {
        const channelname =
          match.match(/name="(.*?)"/)?.[1] || channelName.replace("#", "");

        elements.push(
          <Tippy
            key={offset}
            content={channelname}
            animation="shift-away"
            arrow={true}
          >
            <span
              style={{
                color: "#FFFFFF",
                backgroundColor: "#3c4270",
                padding: "0.1rem 0.4rem",
                borderRadius: "0.25rem",
              }}
              className="cursor-pointer"
            >
              {channelName}
            </span>
          </Tippy>,
        );
      }
      // Handle role mention
      else if (roleName) {
        const color = match.match(/color="(.*?)"/)?.[1] || "#FFFFFF";
        const rolename =
          match.match(/roleName="(.*?)"/)?.[1] || roleName.replace("@", "");

        elements.push(
          <Tippy
            key={offset}
            content={rolename}
            animation="shift-away"
            arrow={true}
          >
            <span
              style={{
                color: color,
                backgroundColor: color + "1A",
                padding: "0.1rem 0.4rem",
                borderRadius: "0.25rem",
              }}
              className={cn("cursor-pointer")}
            >
              {roleName}
            </span>
          </Tippy>,
        );
      }
      // Handler special tags
      else if (specialTag) {
        elements.push(
          <span
            key={offset}
            className="cursor-pointer text-blue-500"
          >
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
