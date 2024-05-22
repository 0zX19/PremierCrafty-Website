// import { IconCustom } from "@/components/Icon";
import { Ourbots, getDataBot } from "@/lib/list_ourbot";
import { OfficialBots, getDataBot2 } from "@/lib/list_officialbots";
import Image from "next/image";
import Link from "next/link";
import { BsBoxArrowRight } from "react-icons/bs";

export const metadata = {
  title: "Our Bots",
};

async function getData() {
  return { userBot: await getDataBot(Ourbots) };
}

async function getData2() {
  return { userBot2: await getDataBot(OfficialBots) };
}

export default async function Ourbot() {
  const { userBot } = await getData();
  const { userBot2 } = await getData2();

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
        this is our developer bot
      </p>

      <div className="py-20 pt-20" />
      {/* OFFICIAL SECTION */}
      <div className="container mx-auto px-6 py-10">
        <h3 className="text-center text-3xl font-semibold text-white sm:text-4xl">
          OFFICIAL BOTS
        </h3>

        <div className="mx-auto mb-[4rem] mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
        </div>

        <div className="mt-5 grid h-auto grid-cols-1 place-content-center items-center justify-evenly justify-items-center gap-5 rounded-lg duration-300 ease-out md:grid-cols-2 lg:mt-0 lg:grid-cols-3 lg:items-start">
          {userBot2.map(({ name, description, image, invite: link }, index) => {
            const alt = name.toLowerCase().replace(" ", "_") + "_image";

            return (
              <div
                key={index}
                className="w-auto place-content-center justify-evenly rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 p-4 shadow-lg transition-all duration-200 hover:shadow-xl vm:w-[19rem] md:w-[22rem] lg:w-[19rem] xl:w-[25rem] 2xl:w-[28rem]"
              >
                <Link
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="relative max-w-[33rem]"
                >
                  <Image
                    src={image}
                    alt={alt}
                    width={1000}
                    height={1000}
                    className="pointer-events-none mx-auto h-auto w-full cursor-pointer rounded-lg"
                  />
                </Link>

                <div className="mt-5">
                  <span className="pointer-events-none text-sm font-semibold uppercase tracking-wide text-indigo-500">
                    {name}
                  </span>
                </div>

                <div
                  className="text-md overflow-small pointer-events-none h-24 font-normal text-white/90"
                  style={{ overflow: "auto" }}
                >
                  {description}
                </div>

                <Link target="_blank" rel="norefferer" href={link}>
                  <div className="flex justify-center">
                    <button className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                      Invite Our Bots
                    </button>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <div className="py-20" />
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
          {userBot.map(({ name, description, image, invite: link }, index) => {
            const alt = name.toLowerCase().replace(" ", "_") + "_image";

            return (
              <div
                key={index}
                className="w-auto place-content-center justify-evenly rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 p-4 shadow-lg transition-all duration-200 hover:shadow-xl vm:w-[19rem] md:w-[22rem] lg:w-[19rem] xl:w-[25rem] 2xl:w-[28rem]"
              >
                <Link
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="relative max-w-[33rem]"
                >
                  <Image
                    src={image}
                    alt={alt}
                    width={1000}
                    height={1000}
                    className="pointer-events-none mx-auto h-auto w-full cursor-pointer rounded-lg"
                  />
                </Link>

                <div className="mt-5">
                  <span className="pointer-events-none text-sm font-semibold uppercase tracking-wide text-indigo-500">
                    {name}
                  </span>
                </div>

                <p
                  className="text-md overflow-small pointer-events-none h-24 font-normal text-white/90"
                  style={{ overflow: "auto" }}
                >
                  {description}
                </p>

                <Link target="_blank" rel="norefferer" href={link}>
                  <div className="flex justify-center">
                    <button className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                      Invite Our Bots
                    </button>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
