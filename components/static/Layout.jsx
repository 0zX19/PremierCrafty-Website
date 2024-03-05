"use client";

import React, { useState, useEffect } from "react";
import Proviers from "@components/provider/Providers";
import BackToTopButton from "@components/BackToTopButton";
import BGLayout from "@components/cosmetic/BGLayout";
import Footer from "@components/static/Footer";
import Navbar from "@components/static/Navbar";
import Preloader from "@/components/loadingscreenn";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const Layout = ({ children }) => {
  const [load, upadateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);
  return (
    <Proviers defaultTheme="blue">
      <Preloader load={load} />
      <main className="land relative z-50 w-full scroll-smooth border-t-4 border-color_custom-800 sm:z-50 md:z-50 lg:z-50">
        <BGLayout />
        <Navbar />
        <div className="z-20 mx-auto w-full scroll-smooth px-5 transition-all duration-200">
          {children}
        </div>
        <BackToTopButton />
        <SpeedInsights />
        <Analytics />
        <Footer />
      </main>
    </Proviers>
  );
};

export default Layout;
