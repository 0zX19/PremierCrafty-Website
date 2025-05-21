import "@/public/css/customColors.css";
import "@/public/css/global.css";
import "@/public/css/tippy.css";
import "./globals.css";

import Providers from "@/components/provider/Providers";
import config from "@/config/company.mjs";

const {
	company: { description, thumnail, images, name, sortDescription },
} = config;

/**
 * @type {import('next').Viewport}
 */
export const viewport = { themeColor: "#6b46c1" };

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
	title: { template: `${name} - %s`, default: `${name} - ${sortDescription}` },
	description,
	icons: [{ url: "/img/crafty.webp", sizes: "128x128", type: "image/png" }],

	twitter: {
		card: "summary",
		site: "@PremierCrafty",
		creator: "@PremierCrafty",
		images: images,
		title: name,
		description: description,
	},

	openGraph: {
		type: "website",
		title: name,
		siteName: name,
		description: description,
		images: images,
		thumnail: thumnail,
	},
};

/**
 * @param {object} props
 * @param {React.JSX.Element} [props.children]
 */
export default async function RootLayout({ children }) {
	return (
		<html suppressHydrationWarning>
			<body>
				<Providers theme={{ defaultTheme: "violet", storageKey: "theme" }}>{children}</Providers>
			</body>
		</html>
	);
}
