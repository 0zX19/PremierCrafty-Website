"use client";

import React, { useState, useEffect } from "react";
import Providers from "@components/provider/Providers";
import BackToTopButton from "@components/BackToTopButton";
import BGLayout from "@components/cosmetic/BGLayout";
import Footer from "@components/static/Footer";
import Navbar from "@components/static/Navbar";
import Preloader from "@/components/LoadingScreen";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const Layout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
<<<<<<< HEAD
      upadateLoad(false);
    }, 1100);

=======
      setIsLoading(false);
    }, 1000);
>>>>>>> 2e618ce (Refactor loading screen and gallery page)
    return () => clearTimeout(timer);
  }, []);

  return (
    <Providers defaultTheme="blue">
      <main className="land relative z-50 w-full scroll-smooth border-t-4 border-color_custom-800 sm:z-50 md:z-50 lg:z-50">
        <Preloader load={!isLoading} />
        <div className="h-full w-full" hidden={isLoading}>
          <BGLayout />
          <Navbar />
          <div className="z-20 mx-auto w-full scroll-smooth px-5 transition-all duration-200">
            {children}
          </div>
          <BackToTopButton />
          <SpeedInsights />
          <Analytics />
          <Footer />
        </div>
      </main>
    </Providers>
  );
};

export default Layout;
