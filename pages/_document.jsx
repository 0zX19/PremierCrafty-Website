import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {

  render() {
    return (
      <Html>
        <Head>
          <link rel="apple-touch-icon" href="/Haruka2.jpg" />
          <meta name="robots" content="index,follow" />
          <meta name="googlebot" content="index,follow" />
          <meta
            name="description"
            content="Haruka Multipurpose bot with 118 commands that can use for Music, Radio Stations and Moderation, ETC"
          />
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:site" content="@Haruka" />
          <meta name="twitter:creator" content="@Haruka" />
          <meta property="og:url" content="https://haruka-chan.vercel.app/" />
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Haruka" />
          <link
            rel="icon"
            href="/img/Haruka2.png"
            type="image/x-icon"
          />
          <meta
            property="og:description"
            content="Haruka Multipurpose bot with 106 commands that can use for Music, Radio Stations and Moderation, ETC"
          />
          <meta property="og:image" content="/img/Haruka2.jpg" />
          <meta property="og:thumbnail" content="/img/HarukaNew.png"/>
          <meta property="og:image:alt" content="Haruka" />
          <meta property="og:locale" content="en_GB" />
          <meta
            property="og:site_name"
            content="Welcome to Haruka"
          />
          <meta name="theme-color" content="#ffffff" />
          <link rel="icon" href="/img/Haruka2.jpg" type="image/x-icon" />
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
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
