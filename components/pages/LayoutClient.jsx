"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import Navbar from "../static/Navbar";

export default function LayoutClient({ children }) {
  const [news, setNews] = useState(false);

  return (
    <>
      <Navbar disableNews={setNews} />
      <section
        className={cn(
          "z-20 mx-auto w-full scroll-smooth transition-all duration-200",
          news ? "mt-[8rem]" : "mt-[14rem]",
        )}
      >
        {children}
      </section>
    </>
  );
}
