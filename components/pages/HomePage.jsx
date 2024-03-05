"use client";

import { useInView, animated } from "@react-spring/web";
import Image from "next/image";
import Link from "next/link";
import Type from "../Type";

const icons = [
  {
    title: "Discord bot",
    description:
      "We serve custom discord bot with features choosen by customers.",
    image: "/img/discordbot.png",
  },
  {
    title: "Source code",
    description:
      "We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.",
    image: "/img/dev.png",
  },
  {
    title: "Template code",
    description:
      "Template code mean ready to use to your discord bot, you can check from our official and particular bots.",
    image: "/img/templatecode.png",
  },
  {
    title: "Server Builder",
    description:
      "You want to build a discord server but dont know how to setup? We can help you with experienced staff.",
    image: "/img/discordbot.png",
  },
  {
    title: "Apps Premium",
    description:
      "You’re watching a video or listening to a song through the media application but bothered by the number of ads? we can provide a variety of premium applications to free you from the many ads.",
    image: "/img/premiumapp.png",
  },
  {
    title: "Graphic Design",
    description:
      "If you need some graphic design for your discord server or any productions, we serve any design you need.",
    image: "/img/graphicdesign.png",
  },
];

export default function HomePage() {
  const [ref, springs] = useInView(
    () => ({
      from: {
        opacity: 0,
        y: 100,
      },
      to: {
        opacity: 1,
        y: 0,
      },
      delay: 300,
    }),
    {
      rootMargin: "-40% 0%",
    },
  );

  const [ref2, springs2] = useInView(
    () => ({
      from: {
        opacity: 0,
        y: 100,
      },
      to: {
        opacity: 1,
        y: 0,
      },
      delay: 300,
    }),
    {
      rootMargin: "-40% 0%",
    },
  );

  return (
    <div className="mb-[15rem] mt-[5rem]">
      <div className="relative mx-auto mb-[5rem] grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
        <div className="container relative mx-auto flex flex-col-reverse gap-5 px-5 py-6 lg:grid lg:grid-cols-2">
          <div className="mt-5 flex animate-fade-right flex-col animate-alternate animate-fill-backwards animate-once animate-ease-in-out">
            <div className="leading-tighter mb-3 text-3xl font-extrabold tracking-tighter text-white md:text-5xl lg:text-5xl">
              Premier{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Crafty
              </span>
            </div>
            <div className="shadow-md shadow-cyan-500 drop-shadow-md leading-tighter mb-2 w-max rounded-lg bg-white bg-gradient-to-r from-blue-500 to-teal-400 bg-cover px-3 text-2xl font-extrabold tracking-tighter text-white hover:text-white md:text-4xl dark:bg-white">
              <Type />
            </div>
            <div className="leading-tighter mb-4 mt-4 text-lg font-semibold tracking-tighter text-gray-300 antialiased">
              <p className="font-semibold text-gray-300">
                Welcome to Premier Crafty, a place that provides server building
                services, discord bots, design, which of course can make your
                server look more attractive
              </p>
            </div>

            <div className="flex flex-col justify-start space-y-5 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
                <button className="lg:px-13 mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-12 py-3 text-center text-sm font-semibold text-white shadow-md shadow-sky-400 drop-shadow-md delay-150 hover:bg-indigo-500 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 lg:py-4 dark:focus:ring-cyan-300">
                  <Image
                    alt=""
                    width={50}
                    height={50}
                    src="/img/discord.png"
                    className="mr-2 h-5 w-5"
                  />
                  Join Our Server
                </button>
              </Link>
              <Link href="/faq">
                <button className="lg:px-13 mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-12 py-3 text-center text-sm font-semibold text-white shadow-md shadow-sky-400 drop-shadow-md delay-150 hover:bg-indigo-500 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 lg:py-4 dark:focus:ring-cyan-300">
                  <Image
                    alt=""
                    width={50}
                    height={50}
                    src="/img/question.png"
                    className="mr-2 h-5 w-5"
                  />
                  FAQs
                </button>
              </Link>
            </div>
          </div>

          <div className="undrag animation-timing-function pointer-events-none mx-auto w-full animate-fade-left rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 shadow-md shadow-sky-400 drop-shadow-md animate-alternate animate-fill-backwards animate-once animate-ease-in-out">
            <Image
              alt=""
              height="600"
              width="600"
              src="/img/banner2.jpg"
              className="w-full rounded-xl"
            />
          </div>
        </div>
      </div>

      <animated.div ref={ref} style={springs}>
        <div className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
          <div className="flex flex-col items-center justify-center">
<<<<<<< HEAD
            <div className="shadow-color_custom-500 drop-shadow-md rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 p-5 shadow-lg ring-4 ring-blue-500">
=======
            <div className="rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 p-5 shadow-lg shadow-color_custom-500 ring-2 ring-black drop-shadow-md">
>>>>>>> 2e618ce (Refactor loading screen and gallery page)
              <div className="">
                <h1 className="animateHeader mt-2 text-left text-lg font-semibold text-white/90">
                  Premier Crafty is a Market Server for your discord server and
                  user needs, we also provide other services such as Top Up
                  Diamond Mobile Legend and Premium App, please check the
                  Product Category to see some of the services we provide. Some
                  of the provisions that we apply include:
                </h1>
                <div className="mx-auto mt-6 flex justify-center">
                  <span className="inline-block h-1 w-40 rounded-full bg-white" />
                  <span className="mx-1 inline-block h-1 w-3 rounded-full bg-white" />
                  <span className="inline-block h-1 w-1 rounded-full bg-white" />
                </div>
                <div className="mt-5 list-inside text-left font-semibold text-white">
                  <p className="py-2">
                    1. Shop Open Order from 9.00 AM - 22.00 PM
                  </p>
                  <p className="py-2">
                    2. If the customer opens the ticket above our open order
                    hours, it will be responded or worked on the next day
                  </p>
                  <p className="py-2">
                    3. Especially for discord・bot we do not accept projects
                    that harm other parties such as spamming, scamming, raids
                    etc.
                  </p>
                  <p className="py-2">
                    4. Please Open Ticket if you want to ask for more details or
                    are ready to make an order transaction
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </animated.div>

      <div className="wrapper">
        <div className="wrapper container flex flex-col items-center justify-center">
          <div className="content relative mx-auto pt-24 lg:pt-48">
            {icons.map(({ title, image, description }, i) => {
              const alt = title.toLowerCase().replace(" ", "_") + "_image";
              const isEven = i % 2 === 0;

              return (
                <div
                  key={i}
                  className="image-alignment flex grid-flow-row-dense grid-cols-12 flex-col gap-20 px-4 pb-32 selection:animate-fade-up selection:animate-delay-1000 md:px-8 lg:grid lg:items-center lg:pb-48 2xl:px-0"
                >
                  <div className={` ${isEven ? "" : "lg:order-2"} col-span-5`}>
                    <Image
                      alt={alt}
                      width={500}
                      height={500}
                      draggable="false"
                      loading="lazy"
                      src={image}
                      className="pointer-events-none w-auto md:max-w-[400px] lg:w-full"
                    />
                  </div>

                  <div
                    className={`order-0 col-span-7 mt-8 flex flex-col lg:mt-0`}
                  >
                    <div className="flex items-center gap-3">
                      <h2 className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-4xl font-bold text-transparent">
                        {title}
                      </h2>
                    </div>
                    <p className="mt-2 text-xl text-white opacity-75">
                      {description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

<<<<<<< HEAD
      <animated.div ref={ref2} style={springs2}>
=======
>>>>>>> 2e618ce (Refactor loading screen and gallery page)
      <div className="relative mx-auto mb-24 grid max-w-screen-xl grid-cols-1 flex-col items-center py-6 sm:grid-cols-1 sm:py-5 md:flex-row md:px-5">
        <section className="w-full rounded-lg bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 ring-2 ring-blue-500">
          <div className="container mx-auto flex flex-col justify-center px-4 py-8 md:p-8">
            <h2 className="text-2xl font-semibold text-white sm:text-4xl">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="mb-8 mt-4 text-gray-400 dark:text-gray-400">
              FAQs Source Code
            </p>

            <div className="space-y-4">
              <details className="w-full rounded-lg border">
                <summary className="focus-visible:ri px-4 py-6 font-semibold text-white focus:outline-none">
                  What is Source Code?
                </summary>
                <p className="-mt-4 ml-4 px-4 py-6 pt-0 font-semibold text-gray-400 dark:text-gray-400">
                  Source Code is a pure code that has been made in such a way
                  and its logic by the{" "}
                  <a className="text-purple-600 hover:underline dark:text-purple-500">
                    Premier Crafty
                  </a>{" "}
                  and{" "}
                  <a className="text-purple-600 hover:underline dark:text-purple-500">
                    Dev Raiden
                  </a>{" "}
                  team.
                </p>
              </details>
              <details className="w-full rounded-lg border">
                <summary className="focus-visible:ri px-4 py-6 font-semibold text-white focus:outline-none">
                  Can I get a source code?
                </summary>
                <p className="-mt-4 ml-4 px-4 py-6 pt-0 font-semibold text-gray-400 dark:text-gray-400">
                  Of course you can, you can request to get a source code if you
                  buy a discord bot product that we sell. And also you must obey
                  the applicable regulations if you want to get a source code.
                </p>
              </details>
              <details className="w-full rounded-lg border">
                <summary className="focus-visible:ri px-4 py-6 font-semibold text-white focus:outline-none">
                  Are there additional costs if you take the source code?
                </summary>
                <p className="-mt-4 ml-4 px-4 py-6 pt-0 font-semibold text-gray-400 dark:text-gray-400">
                  There, you can ask further questions on the ticket that you
                  will make later.
                </p>
              </details>
            </div>
          </div>
        </section>
      </div>
      </animated.div>
    </div>
  );
}
