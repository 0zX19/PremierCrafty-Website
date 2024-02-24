import "../public/css/global.css";
import "../public/css/tippy.css";
import "../public/css/customColors.css";
import "tailwindcss/tailwind.css";
import NProgress from "nprogress";
import Router from "next/router";
import Header from "../components/Static/Header.jsx";
import Footer from "../components/Static/Footer.jsx";
import Image from "next/image";
import BacktoTop from "../components/BackToTopButton.jsx";
import Preloader from "../components/loadingscreenn.jsx";
import React, { useState, useEffect } from "react";

Router.onRouteChangeStart = () => NProgress.start();
Router.onRouteChangeComplete = () => NProgress.done();
Router.onRouteChangeError = () => NProgress.done();

import { ThemeProvider } from "next-themes";

export default function AwardApp({ Component, pageProps }) {
  const [load, upadateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 2100);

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
    },
  ];

  return (
    <ThemeProvider defaultTheme="blue">
      <Preloader load={load} />
      <div className="sm:px-90 lg:px-90 mx-auto scroll-smooth w-full land z-50 sm:z-50 lg:z-50 md:z-50 relative border-t-4 border-amber-600">
        <div
          className="bg-gradient-to-b opacity-[25%] -z-10 absolute top-0 w-full from-amber-600 to-transparent"
          style={{ height: "600px" }}
        />

        <main className="transition-all duration-200 z-20 px-5 sm:px-90 lg:px-90 w-full mx-auto scroll-smooth">
          <Header NavItems={NavItems} />
          <div className=" px-5 md:px-0">
            <div
              style={{ zIndex: "-1" }}
              className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]"
            >
              <Image
                width="600"
                height="600"
                src="/img/crafty.png"
                className="rounded-full"
              />
            </div>
            <div
              style={{ zIndex: "-1" }}
              className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9"
            >
              <Image
                width="600"
                height="600"
                src="/img/crafty.png"
                className="rounded-full"
              />
            </div>
            <Component {...pageProps} />
          </div>
          <BacktoTop />
          <Footer />
        </main>
      </div>
    </ThemeProvider>
  );
}
