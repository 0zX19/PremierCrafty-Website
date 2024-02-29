import "tailwindcss/tailwind.css";

import Image from "next/image";
import Router from "next/router";
import NProgress from "nprogress";
import React, { useEffect, useState } from "react";
import BacktoTop from "../components/BackToTopButton.jsx";
import Footer from "../components/Static/Footer.jsx";
import Header from "../components/Static/Header.jsx";
import Preloader from "../components/loadingscreenn.jsx";
import NavItems from "../lib/list_menu.js";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "../public/css/customColors.css";
import "../public/css/global.css";
import "../public/css/tippy.css";

Router.onRouteChangeStart = () => NProgress.start();
Router.onRouteChangeComplete = () => NProgress.done();
Router.onRouteChangeError = () => NProgress.done();

import { ThemeProvider } from "next-themes";

export default function AwardApp({ Component, pageProps }) {
  const [load, upadateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ThemeProvider defaultTheme="blue">
        <Preloader load={load} />
        <div className="land relative z-50 mx-auto w-full scroll-smooth border-t-4 border-amber-600 sm:z-50 md:z-50 lg:z-50">
          <div
            className="absolute top-0 -z-10 w-full bg-gradient-to-b from-amber-500 to-transparent opacity-[25%]"
            style={{ height: "600px" }}
          />
          <Header NavItems={NavItems} />
          <main className="z-20 mx-auto w-full scroll-smooth px-5 transition-all duration-200">
            <div
              style={{ zIndex: "-1" }}
              className="undrag pointer-events-none absolute -left-[10vw] top-[8vw] hidden h-[35vw] flex-shrink-0 rotate-[1deg] opacity-10 grayscale xl:block"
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
              className="undrag -rotate-9 pointer-events-none absolute -right-[15vw] top-[13vw] hidden h-[90vw] opacity-10 grayscale xl:block"
            >
              <Image
                width="600"
                height="600"
                src="/img/crafty.png"
                className="rounded-full"
              />
            </div>
            <Component {...pageProps} />
            <BacktoTop />
            <Analytics />
            <SpeedInsights />
            <Footer />
          </main>
        </div>
      </ThemeProvider>
    </>
  );
}
