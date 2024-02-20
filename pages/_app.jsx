import "../public/css/global.css";
import "../public/css/tippy.css";
import "../public/css/customColors.css";
import "tailwindcss/tailwind.css";
import NProgress from "nprogress";
import Router, { useRouter } from "next/router";
import Head from "next/head";
import Header from "../components/Static/Header.jsx";
import Footer from "../components/Static/Footer.jsx";
import Image from "next/image";
import BacktoTop from "../components/BackToTopButton.jsx";
import Preloader from "../components/loadingscreenn";
import React, { useState, useEffect } from "react";

Router.onRouteChangeStart = () => NProgress.start();
Router.onRouteChangeComplete = () => NProgress.done();
Router.onRouteChangeError = () => NProgress.done();

import { ThemeProvider } from 'next-themes'

export default function AwardApp({ Component, pageProps }) {

  const [load, upadateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

 
  const NavItems = [
    {
      link: true,
      name: "Home",
      href: "/",
    },
    {
      link: true,
      name: "Bot Cathy",
      href: "/botcathy",
    },
    {
      link: true,
      name: "Our bots",
      href: "/ourbot",
    },
    {
      link: true,
      name: "Staff & Teams",
      href: "/staff",
    },
    {
      link: true,
      name: "Product",
      href: "/product",
    },
    {
      link: true,
      name: "Gallery",
      href: "/gallery",
    }
  ]

  return (
    <Preloader load={load}>
    <ThemeProvider defaultTheme='blue'>
    <div className="min-w-[85vh] max-w-screen-3xl lg:min-w-[85vh] min-h-[85vh] md:min-h-[85vh] sm:px-90 lg:px-90 mx-auto scroll-smooth w-full land z-50 sm:z-50 lg:z-50 md:z-50h-screen md:mind-h-screen sm:mind-h-screen lg:min-h-screen relative border-t-4 border-amber-600">
      <div
        className="relative bg-gradient-to-b z-10 opacity-[25%] absolute top-0 w-full from-amber-600 to-transparent"
        style={{ height: "600px" }}
      />
      <Head>
        <title>
         Premier Crafty - Development
        </title>
      </Head>
      <main className="md:mind-h-screen sm:mind-h-screen lg:min-h-screen xl:min-h-screen transition-all duration-200 z-10 absolute inset-0 px-5 min-w-[85vh] max-w-screen-3xl xl:min-w-[85vh] lg:min-w-[85vh] min-h-[85vh] md:min-h-[85vh] sm:px-90 lg:px-90 w-full mx-auto scroll-smooth">
        <Header NavItems={NavItems} />
        <div className="relative px-5 md:px-0">
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
          <Component {...pageProps} />
        </div>
       <BacktoTop/>
        <Footer />
      </main>
      <div>
        <script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js" />
        <script src="https://unpkg.com/tippy.js@4"/>
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js" />
        <script src="/js/main.js?i=2" />
        <script src="./node_modules/preline/dist/preline.js"/>
      </div>
    </div>
    </ThemeProvider>
    </Preloader>
  );
}
