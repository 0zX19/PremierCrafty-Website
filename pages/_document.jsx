import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          <title>Premier Crafty - Development</title>

          <meta itemProp="name" content="Premier Crafty" />
          <meta
            itemProp="description"
            content="Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc."
          />
          <meta itemProp="image" content="/img/crafty.png" />
          <link rel="apple-touch-icon" src="/img/crafty.png" />
          <meta name="robots" content="index,follow" />
          <meta name="googlebot" content="index,follow" />
          <meta
            name="description"
            content="Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc."
          />
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:site" content="@PremierCrafty" />
          <meta name="twitter:creator" content="@PremierCrafty" />
          <meta property="og:url" content="https://www.premier-crafty.my.id/" />
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Premier Crafty" />
          <link rel="icon" href="/img/crafty.png" type="image/x-icon" />
          <meta
            property="og:description"
            content="Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc."
          />
          <meta property="og:image" content="/img/crafty.png" />
          <meta property="og:thumbnail" content="/img/crafty.png" />
          <meta property="og:image:alt" content="Premier Crafty" />
          <meta property="og:locale" content="en_GB" />
          <meta
            property="og:site_name"
            content="Premier Crafty - Development"
          />
          <meta name="theme-color" content="#1ff4ff" />
          <link rel="icon" href="/img/crafty.png" type="image/x-icon" />
          <link
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://pro.fontawesome.com/releases/v6.0.0-beta1/css/all.css"
            rel="stylesheet"
          />
          <link rel="stylesheet" href="/css/nprogress.css" />
        </Head>

        <body>
          <Main />
          <NextScript
            children={
              <>
                <script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js" />
                <script src="https://unpkg.com/tippy.js@4" />
                <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js" />
                <script src="/js/main.js?i=2" />
                <script src="./node_modules/preline/dist/preline.js" />
                <script src="https://cdn.tailwindcss.com" />
                <script src="https://unpkg.com/aos@2.3.1/dist/aos.js" />
              </>
            }
          />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
