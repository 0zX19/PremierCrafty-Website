/**
 * @typedef {object} FiturBotType
 * @property {string} title
 * @property {string} description
 * @property {string} image
 */

/**
 * @type {FiturBotType[]}
 */
const fiturbot = [
	{
		title: "Automod",
		description:
			"Automod is an advanced moderation system designed to help maintain order and enforce rules within your Discord server automatically. It provides a variety of tools to monitor, manage, and respond to user behavior without constant manual intervention from moderators. The system is flexible and highly customizable, allowing server administrators to tailor its actions to fit the specific needs of their community.",
		image: "/img/fitur_bot/Automod.png",
	},
	{
		title: "Giveaway",
		description:
			"Advanced Giveaways is a robust system designed to streamline the management of giveaways within your Discord server. It offers a user-friendly interface for creating, managing, and concluding giveaways, ensuring an engaging and fair experience for your community members. This system replaces traditional reaction-based entries with button interactions, providing a modern and efficient approach to hosting giveaways.",
		image: "/img/fitur_bot/Giveaway.png",
	},
	{
		title: "Music",
		description:
			"Advanced Music System is a robust, feature-rich music module designed to provide a seamless and immersive audio experience for Discord servers. Utilizing Lavalink for high-performance music streaming, this system offers an array of functionalities that cater to both casual listeners and dedicated music enthusiasts. The Advanced Music System emphasizes ease of use, rich interactivity, and customization, making it a perfect addition for community entertainment, study sessions, gaming nights, or just casual music enjoyment..",
		image: "/img/fitur_bot/Music.png",
	},
	{
		title: "Ticket",
		description:
			"Advanced Ticket System is a sophisticated and fully customizable support system designed to manage user inquiries, feedback, or requests efficiently within a Discord server. This system allows server members to create and manage tickets through a streamlined process, providing a dedicated space for private communication between server staff and users. Built on discord.js v14 and utilizing MongoDB for data storage, the Advanced Ticket System ensures reliable and scalable performance suitable for communities of all sizes.",
		image: "/img/fitur_bot/Ticket.png",
	},
];

export default fiturbot;
