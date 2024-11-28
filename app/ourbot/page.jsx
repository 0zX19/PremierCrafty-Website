import { fetchBotData } from "@/lib/discord/get_members";
import { OfficialBots } from "@/lib/list/list_officialbots";
import { Ourbots } from "@/lib/list/list_ourbot";
import Image from "next/image";
import Link from "next/link";

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: "Our Bots",
};

async function getData() {
  const particularBots = await fetchBotData(Ourbots.map((x) => x.id)).then(
    (members) => {
      return members.map((member) => {
        const data = Ourbots.find((x) => x.id === member.user.id);
        return {
          ...member.user,
          ...data,
        };
      });
    },
  );

  const officialBots = await fetchBotData(OfficialBots.map((x) => x.id)).then(
    (members) => {
      return members.map((member) => {
        const data = OfficialBots.find((x) => x.id === member.user.id);

        return {
          ...member.user,
          ...data,
        };
      });
    },
  );
  return { particularBots, officialBots };
}

export default async function Ourbot() {
  const { officialBots, particularBots } = await getData();

  const Card = ({ items }) => {
    return items.map((item, index) => {
      const { name, description, avatar: image, invite: link } = item;
      const alt = name.toLowerCase().replace(" ", "_") + "_image";

      return (
        <div
          key={index}
          className="group flex flex-col items-center rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:ring-4 hover:ring-color_custom-400"
        >
          {/* Gradient Highlight */}
          <div className="absolute inset-0 -z-10 opacity-0 blur-xl group-hover:opacity-30">
            <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 via-teal-400 to-green-300"></div>
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-orange-300"></div>
          </div>

          <Link
            href={link}
            target="_blank"
            rel="noreferrer"
            className="relative max-w-[33rem]"
          >
            <Image
              height={1000}
              width={1000}
              className="pointer-events-none h-80 w-80 rounded-md object-cover"
              src={image}
              unoptimized={true}
              priority
              alt={alt}
            />
          </Link>

          <h1 className="my-5 mt-5 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
            {name}
          </h1>

          <div
            className="text-md overflow-small pointer-events-none h-24 text-center font-normal text-white/90"
            style={{ overflow: "auto" }}
          >
            {description}
          </div>

          <Link target="_blank" rel="norefferer" href={link}>
            <div className="mt-10 flex gap-4">
              <button className="duration-400 inline-flex transform place-items-end rounded-lg border bg-color_custom-50 px-10 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-color_custom-100 focus:shadow-none">
                Invite Our Bots
              </button>
            </div>
          </Link>
        </div>
      );
    });
  };

  return (
    <div className="py-12">
      <h1 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-5xl dark:text-white">
        Our Bots
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
      </div>

      <p className="lg:text-1xl mx-auto mb-[6rem] mt-6 max-w-2xl animate-flip-up text-center text-2xl font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
        This is our developer bot
      </p>

      <div className="py-20 pt-20" />

      {/* OFFICIAL SECTION */}
      <section className="rounded-t-lg">
        <h3 className="text-center text-3xl font-semibold text-white sm:text-4xl">
          OFFICIAL BOTS
        </h3>

        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
        </div>

        <div className="container mx-auto px-6 py-10">
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <Card items={officialBots} />
          </div>
        </div>
      </section>

      <div className="py-20 pt-20" />

      {/* PARTICULAR SECTION */}
      <section className="rounded-t-lg">
        <h3 className="text-center text-3xl font-semibold text-white sm:text-4xl">
          PARTICULAR BOTS
        </h3>

        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
        </div>

        <div className="container mx-auto px-6 py-10">
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <Card items={particularBots} />
          </div>
        </div>
      </section>
    </div>
  );
}
