/**
 * @typedef {object} NavItemsType
 * @property {boolean} link
 * @property {string} name
 * @property {string} href
 * @property {boolean} main
 */

/**
 * @type {NavItemsType[]}
 */
const NavItems = [
	{ link: true, name: "Home", href: "/", main: true },
	{ link: true, name: "Bot Cathy", href: "/botcathy" },
	{ link: true, name: "Our bots", href: "/ourbot" },
	{ link: true, name: "Staff & Teams", href: "/staff" },
	{ link: true, name: "Product", href: "/product" },
	{ link: true, name: "Gallery", href: "/gallery" },
	{ link: true, name: "Testimonial", href: "/testimonial" },
	{ link: true, name: "Contact Us", href: "/contactus" },
];

export default NavItems;
