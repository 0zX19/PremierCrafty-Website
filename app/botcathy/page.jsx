import Image from "next/image";
import { FaCogs, FaShieldAlt, FaTicketAlt } from "react-icons/fa";
import Link from "next/link";

export const metadata = {
  title: "Cathy",
  description:
    "Cathy is a multipurpose discord bot using english language, helpfull for your server events and daily activity",
};

export default function BotCathy() {
  return (
    <div className="mb-[16rem] mt-[9rem]">
      <div className="relative mx-auto mb-[7rem] grid grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
        <div className="container relative mx-auto flex flex-col-reverse gap-5 px-5 py-6 lg:grid lg:grid-cols-2">
          <div className="mt-5 flex animate-fade-right flex-col animate-alternate animate-fill-backwards animate-once animate-ease-in-out">
            <div className="leading-tighter mb-3 text-4xl font-extrabold tracking-tighter text-white md:text-5xl lg:text-7xl">
              Time to add Cathy to{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                your server
              </span>
              .
            </div>
            <div className="leading-tighter mb-3 mt-2 text-lg font-semibold tracking-tighter text-gray-300 antialiased">
              <p className="font-semibold text-gray-300">
                Multipurpose discord bot using english language, helpfull for
                your server events and daily activity
              </p>
            </div>

            <div className="flex flex-col justify-start space-y-5 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link
                target="_blank"
                href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot"
              >
                <button className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-blue-500 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-blue-500">
                  <Image
                    alt=""
                    width={50}
                    height={50}
                    src="/img/discord.png"
                    className="mr-2 h-5 w-5"
                  />
                  Add to Discord
                </button>
              </Link>
              <Link target="_blank" href="https://discord.gg/CV5WQuWf9G">
                <button className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-blue-500 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-blue-500">
                  <Image
                    alt=""
                    width={50}
                    height={50}
                    src="/img/share.png"
                    className="mr-2 h-5 w-5"
                  />
                  Support Discord
                </button>
              </Link>
            </div>
          </div>
          <div className="flex w-full justify-center sm:flex md:flex">
            <div className="justify-between">
              <span className="undrag pointer-events-none -top-[10vw] h-[25vw] items-center justify-between shadow-2xl">
                <Image
                  height="320"
                  width="320"
                  alt="cathy-img"
                  src="/img/cattyyy.png"
                  className="animation-timing-function animate-fade-left rounded-lg drop-shadow-xl animate-alternate animate-fill-backwards animate-once animate-ease-in-out"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="py-10" />
      <section className="py-12 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center xl:max-w-2xl">
            <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-50 sm:text-4xl xl:text-5xl">
              Features
            </h2>
          </div>

          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
          </div>

          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-y-4 text-center sm:mt-12 sm:grid-cols-2 sm:gap-x-8 sm:text-left lg:mt-20 lg:max-w-6xl lg:grid-cols-2">
            <div className="relative">
              <div className="relative h-full overflow-hidden rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 shadow-md">
                <div className="p-9">
                  <FaShieldAlt className="text-3xl text-color_custom-500" />
                  <h3 className="mt-6 text-2xl font-semibold text-white sm:mt-10">
                    Security
                  </h3>
                  <p className="mt-6 text-base font-bold text-gray-300">
                    An open source safe bot that you can browse and help us
                    develop.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-full overflow-hidden rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 shadow-md">
                <div className="p-9">
                  <FaCogs className="text-3xl text-color_custom-500" />
                  <h3 className="mt-6 text-2xl font-semibold text-white sm:mt-10">
                    Moderation
                  </h3>
                  <p className="mt-6 text-base font-bold text-gray-300">
                    Moderate your server with a wide range of commands. From
                    simple ones like kick and ban to more advanced ones like
                    purge and mute.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-full overflow-hidden rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 shadow-md">
                <div className="p-9">
                  <FaTicketAlt className="text-3xl text-color_custom-500" />
                  <h3 className="mt-6 text-2xl font-semibold text-white sm:mt-10">
                    Ticket
                  </h3>
                  <p className="mt-6 text-base font-bold text-gray-300">
                    This is a system ticket, the special command is very perfect
                    and detailed
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-full overflow-hidden rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 shadow-md">
                <div className="p-9">
                  <FaCogs className="text-3xl text-color_custom-500" />
                  <h3 className="mt-6 text-2xl font-semibold text-white sm:mt-10">
                    Optimization
                  </h3>
                  <p className="mt-6 text-base font-bold text-gray-300">
                    With fast and customizable settings specific to your server,
                    Cathy gives you a musical pleasure to the fullest.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="py-10" />
    </div>
  );
}
