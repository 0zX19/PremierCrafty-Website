import { getDataBot } from "@/lib/discord/getMemByIds";
import { OfficialBots } from "@/lib/list_officialbots";
import { Ourbots } from "@/lib/list_ourbot";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Our Bots",
};

async function getData() {
  const particularBots = await getDataBot(Ourbots.map((x) => x.id)).then(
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

  const officialBots = await getDataBot(OfficialBots.map((x) => x.id)).then(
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
          className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl"
        >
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
              <button className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                Invite Our Bots
              </button>
            </div>
          </Link>
        </div>
      );
    });
  };

  return (
    <div className="mb-[20rem] mt-[13rem]">
      <h1 className="animate-flip-up text-center text-4xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-5xl dark:text-white">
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

      {/* <div className="container mx-auto px-6 py-10">
        <h3 className="text-center text-3xl font-semibold text-white sm:text-4xl">
          OFFICIAL BOTS
        </h3>

        <div className="mx-auto mb-[4rem] mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
        </div>

        <div className="mt-5 grid h-auto grid-cols-1 place-content-center items-center justify-evenly justify-items-center gap-5 rounded-lg duration-300 ease-out md:grid-cols-2 lg:mt-0 lg:grid-cols-3 lg:items-start">
          <Card items={officialBots} />
        </div>
      </div> */}

      {/* <div className="py-20" />
      <h3 className="text-center text-3xl font-semibold text-white sm:text-4xl">
        PARTICULAR
      </h3>

      <div className="mx-auto mb-[4rem] mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
      </div>

      <div className="place-content-center pb-2">
        <div className="mt-5 grid h-auto grid-cols-1 place-content-center items-center justify-evenly justify-items-center gap-5 rounded-lg duration-300 ease-out md:grid-cols-2 lg:mt-0 lg:grid-cols-3 lg:items-start">
          <Card items={ourbots} />
        </div>
      </div> */}
    </div>
  );
}
