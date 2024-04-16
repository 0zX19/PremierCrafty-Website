"use client";

import WidgedPage from "@/components/static/Widget";
import Preloader from "@/components/LoadingScreen";
import BGLayout from "@/components/cosmetic/BGLayout";
import Providers from "@/components/provider/Providers";
import Analystics from "@/components/static/Analystic";
import Footer from "@/components/static/Footer";
import Navbar from "@/components/static/Navbar";
import { useEffect, useState } from "react";

export default function Layout({
  children,
  footer: { userBot, userCreateBy },
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Providers
      theme={{
        defaultTheme: "blue",
      }}
    >
      <main className="relative z-50 w-full min-w-[23rem] scroll-smooth border-t-2 border-color_custom-800 bg-[#0f0f0f] sm:z-50 md:z-50 lg:z-50">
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
          <Footer userBot={userBot} userCreateBy={userCreateBy} />
          <WidgedPage />
          {/* End Pages Component */}

          {/* Analytics Component */}
          {process.env.NODE_ENV === "development" && <Analystics />}
          {/* End Analytics Component */}
        </div>
      </main>
    </Providers>
  );
}
