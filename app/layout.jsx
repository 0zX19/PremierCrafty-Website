import "@/public/css/customColors.css";
import "@/public/css/global.css";
import "@/public/css/tailwind.css";
import "@/public/css/tippy.css";

import Script from "next/script";

import config from "@/company.config.mjs";
import Providers from "@/components/provider/Providers";
import LayoutServer from "./_components/LayoutServer";
import { fetchGuildChannelById } from "@/lib/discord/get_channels";

const {
  company: { description, thumnail, images, name, sortDescription },
} = config;

/**
 * @type {import('next').Viewport}
 */
export const viewport = {
  themeColor: "#1ff4ff",
};

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: {
    template: `${name} - %s`,
    default: `${name} - ${sortDescription}`,
  },
  description,
  icons: [
    {
      url: "/img/crafty.webp",
      sizes: "128x128",
      type: "image/png",
    },
  ],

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

export default async function RootLayout({ children }) {
  return (
    <html data-theme={"blue"}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://pro.fontawesome.com/releases/v6.0.0-beta1/css/all.css"
        />
      </head>
      <body>
        <Providers theme={{ defaultTheme: "blue" }}>
          <LayoutServer>{children}</LayoutServer>
        </Providers>

        {/* Script */}
        <Script
          src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
          async
        />
        <Script src="https://unpkg.com/tippy.js@4" async />
        <Script
          src="https://unpkg.com/versoly-ui@1.0.6/dist/versoly-ui.js"
          async
        />
        <Script
          src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"
          async
        />
        <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" async />
      </body>
    </html>
  );
}
