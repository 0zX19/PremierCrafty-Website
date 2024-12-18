"use server";

import BGLayout from "@/components/cosmetic/Bglayout";
import FooterClient from "@/components/pages/Footer";
import Analystics from "@/components/static/Analystic";
import Navbar from "@/components/static/Navbar";
import WidgedPage from "@/components/static/Widget";
import { fetchUserData } from "@/lib/discord/get_members";
import { Ourbots } from "@/lib/list/list_ourbot";
import { Owner } from "@/lib/list/list_ourteam";
import { CreateBy } from "@/lib/list_footer/list_create_by";
import { cn } from "@/lib/utils";

export async function getData() {
  const users = await fetchUserData(
    [...Ourbots, ...CreateBy, ...Owner].map((user) => user.id),
  );

  const userBots = users
    .filter((user) => Ourbots.some((x) => x.id === user.user.id))
    .map((member) => {
      const data = Ourbots.find((item) => item.id === member.user.id);
      return {
        ...member.user,
        ...data,
      };
    });

  const userCreators = users
    .filter((user) => CreateBy.some((x) => x.id === user.user.id))
    .map((member) => {
      const data = CreateBy.find((item) => item.id === member.user.id);
      return {
        ...member.user,
        ...data,
      };
    });

  const userMer = users.filter((user) =>
    Owner.some((x) => x.id === user.user.id),
  );

  return {
    userMer: userMer[0]?.user,
    footer: { userBots, userCreators },
  };
}

export default async function LayoutServer({ children }) {
  const { footer, userMer } = await getData();

  return (
    <main className="relative z-50 w-full overflow-hidden border-t-2 border-color_custom-800 bg-[#0f0f0f] sm:z-50 md:z-50 lg:z-50">
      {/* Background Component */}
      <BGLayout />
      {/* End Background Component */}

      {/* Pages Component */}
      <Navbar />
      <section
        className={cn(
          "z-20 mx-auto w-full scroll-smooth transition-all duration-200",
          "mt-[14rem]",
        )}
      >
        {children}
      </section>
      <FooterClient
        userBot={footer.userBots}
        userCreateBy={footer.userCreators}
      />
      {/* End Pages Component */}

      <WidgedPage userMer={userMer} />

      {/* Analytics Component */}
      {process.env.NODE_ENV === "development" && <Analystics />}
      {/* End Analytics Component */}
    </main>
  );
}
