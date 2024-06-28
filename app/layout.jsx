import "@/public/css/customColors.css";
import "@/public/css/global.css";
import "@/public/css/tailwind.css";
import "@/public/css/tippy.css";

import Layout from "@/components/static/Layout";
import Script from "next/script";
import { getDataBot, Ourbots } from "@/lib/list_ourbot";

import config from "@/company.config.mjs";
import { CreateBy, getDataCreateBy } from "@/lib/ListFooter/list_create_by";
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

async function getData() {
  const userBot = await getDataBot(Ourbots);
  const userCreateBy = await getDataCreateBy(CreateBy);
  return { userBot, userCreateBy };
}

export default async function RootLayout({ children }) {
  const { userBot, userCreateBy } = await getData();

  return (
    <html lang="id">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
        />
        <link
          href="https://pro.fontawesome.com/releases/v6.0.0-beta1/css/all.css"
          rel="stylesheet"
        />
      </head>
      <body>
        <Layout footer={{ userBot, userCreateBy }}>{children}</Layout>

        {/* Script */}
        <Script
          src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
          async
        />
        <Script src="https://unpkg.com/tippy.js@4" async />
        <Script src="../path/to/versoly-ui/dist/versoly-ui.js" />
        <Script src="https://unpkg.com/versoly-ui@1.0.6/dist/versoly-ui.js" />
        <Script
          src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"
          async
        />
        <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" async />
      </body>
    </html>
  );
}
