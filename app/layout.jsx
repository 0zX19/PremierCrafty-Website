import "@/public/css/tailwind.css";
import "@/public/css/customColors.css";
import "@/public/css/global.css";
import "@/public/css/tippy.css";
import Layout from "@/components/static/Layout";
import Script from "next/script";

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: {
    template: "Premier Crafty - %s",
    default: "Premier Crafty - Indonesian Market and Developers Team",
  },
  description:
    "Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc.",
  appleWebApp: true,
  images:
    "https://cdn.discordapp.com/attachments/1194872091112112229/1194872254799024138/premier_crafty.png?ex=65f28801&is=65e01301&hm=4e19ea89c8c9fd02adc6743a9e482fce36b4dd2cd654e4581f4da6b24642cb74&",
  icons: [
    {
      url: "/img/crafty.png",
      sizes: "128x128",
      type: "image/png",
    },
  ],
  openGraph: {
    images: [
      "https://cdn.discordapp.com/attachments/1194872091112112229/1194872254799024138/premier_crafty.png?ex=65f28801&is=65e01301&hm=4e19ea89c8c9fd02adc6743a9e482fce36b4dd2cd654e4581f4da6b24642cb74&",
    ],
  },
};

export default function RootLayout({ children }) {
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

        {/* <meta property="og:image" content="/img/crafty.png" /> */}
        {/* <meta property="og:thumbnail" content="/img/crafty.png" /> */}

        <meta name="theme-color" content="#1ff4ff" />
        <link rel="icon" href="/img/crafty.png" type="image/x-icon" />
        <meta property="og:image" content="/img/crafty.png" />
        <meta property="og:thumbnail" content="/img/crafty.png" />
        <meta name="theme-color" content="#1ff4ff" />
        <link rel="icon" href="/img/crafty.png" type="image/x-icon" />
        {/* whatsapp */}
        <meta property="og:site_name" content="Premier Crafty" />
        <meta property="og:title" content="Premier Crafty" />
        <meta
          property="og:description"
          content="Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc."
        />
        <meta
          rel="icon"
          property="og:image"
          content="/img/crafty.png"
          type="image/x-icon"
        />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#1ff4ff" />
      </head>
      <body>
        <Layout>{children}</Layout>

        {/* Script */}
        <Script src="../node_modules/preline/dist/preline.js" />
        <Script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js" />
        <Script src="https://unpkg.com/tippy.js@4" />
        <Script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js" />
        <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" />
      </body>
    </html>
  );
}
