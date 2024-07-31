import BGLayout from "@/components/cosmetic/BGLayout";
import LayoutClient from "@/components/pages/LayoutClient";
import Analystics from "@/components/static/Analystic";
import Navbar from "@/components/static/Navbar";
import WidgedPage from "@/components/static/Widget";

import FooterServer from "./Footer";

export default async function LayoutServer({ children }) {
  return (
    <LayoutClient>
      {/* Background Component */}
      <BGLayout />
      {/* End Background Component */}

      {/* Pages Component */}
      <Navbar />

      <section className="z-20 mx-auto mt-[10rem] w-full scroll-smooth px-5 transition-all duration-200">
        {children}
      </section>

      <FooterServer />

      <WidgedPage />
      {/* End Pages Component */}

      {/* Analytics Component */}
      {process.env.NODE_ENV === "development" && <Analystics />}
      {/* End Analytics Component */}
    </LayoutClient>
  );
}
