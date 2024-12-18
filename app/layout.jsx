import "@/public/css/customColors.css";
import "@/public/css/global.css";
import "@/public/css/tippy.css";
import "./globals.css";

import config from "@/company.config.mjs";
import Providers from "@/components/provider/Providers";
import LayoutServer from "./_components/LayoutServer";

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
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <Providers
          theme={{
            defaultTheme: "blue",
            disableTransitionOnChange: true,
            enableSystem: false,
          }}
        >
          <LayoutServer>{children}</LayoutServer>
        </Providers>
      </body>
    </html>
  );
}
