"use client";

import Preloader from "@components/LoadingScreen";
import BGLayout from "@components/cosmetic/BGLayout";
import Providers from "@components/provider/Providers";
import Footer from "@components/static/Footer";
import Navbar from "@components/static/Navbar";
import WidgedPage from "@/components/static/Widget";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useEffect, useState } from "react";

const Layout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Providers theme={{ defaultTheme: "blue" }}>
      <main className="relative z-50 w-full min-w-[23rem] scroll-smooth border-t-4 border-color_custom-800 bg-[#0f0f0f] sm:z-50 md:z-50 lg:z-50">
        <Preloader load={isLoading} />
        <div className="h-full w-full" hidden={isLoading}>
          {/* Background Component */}
          <BGLayout />
          {/* End Background Component */}

          {/* Pages Component */}
          <Navbar />
          <section className="z-20 mx-auto w-full scroll-smooth px-5 transition-all duration-200">
            {children}
          </section>
          <Footer />
          <WidgedPage />
          {/* End Pages Component */}

          {/* Analytics Component */}
          <SpeedInsights />
          <Analytics />
          {/* End Analytics Component */}
        </div>
      </main>
    </Providers>
  );
};

export default Layout;
