"use client";

import Providers from "@/components/provider/Providers";
import { useEffect } from "react";
import { useState } from "react";

export default function LayoutClient({ children }) {
  const [_, setIsLoading] = useState(true);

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
        {children}
      </main>
    </Providers>
  );
}
