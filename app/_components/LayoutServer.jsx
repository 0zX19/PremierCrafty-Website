"use server";

import BGLayout from "@/components/cosmetic/Bglayout";
import LayoutClient from "@/components/pages/LayoutClient";
import Analystics from "@/components/static/Analystic";
import WidgedPage from "@/components/static/Widget";

import FooterServer from "./FooterServer";

export default async function LayoutServer({ children }) {
  return (
    <main className="relative z-50 w-full overflow-hidden border-t-2 border-color_custom-800 bg-[#0f0f0f] sm:z-50 md:z-50 lg:z-50">
      {/* Background Component */}
      <BGLayout />
      {/* End Background Component */}

      {/* Pages Component */}
      <LayoutClient>{children}</LayoutClient>
      <FooterServer />
      <WidgedPage color="red" />
      {/* End Pages Component */}

      {/* Analytics Component */}
      {process.env.NODE_ENV === "development" && <Analystics />}
      {/* End Analytics Component */}
    </main>
  );
}
