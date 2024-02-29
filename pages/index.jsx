import Link from "next/link";
import Image from "next/image";
import Tippy from "@tippyjs/react";
import { BsBoxArrowRight } from "react-icons/bs";
import Type from "./Type.jsx";
import { useInView, animated } from "@react-spring/web";

export default function Index() {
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
  return (
    <>
      <div className="pt-20" />
      <div className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
        <div className="relative grid grid-cols-1 items-center gap-4 py-6 sm:py-5 md:px-5 lg:grid-cols-2">
          <div className="animation-timing-function row-start-2 flex animate-fade-right flex-col items-start justify-center gap-x-8 animate-alternate animate-fill-backwards animate-once animate-ease-in-out sm:row-start-1">
            <h1 className="leading-tighter mb-3 text-5xl font-extrabold tracking-tighter text-white md:text-5xl">
              Premier{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Crafty
              </span>
            </h1>
            <p className="leading-tighter mb-2 rounded-lg bg-white bg-gradient-to-r from-blue-500 to-teal-400 bg-cover px-3 text-2xl font-extrabold tracking-tighter text-white shadow-lg drop-shadow-lg hover:text-white md:text-4xl dark:bg-white">
              <Type />
            </p>
            <p className="leading-tighter mb-4 mt-4 text-lg font-semibold tracking-tighter text-gray-300 antialiased">
              <a className="font-semibold text-gray-300">
                Welcome to Premier Crafty, a place that provides server building
                services
              </a>
              , <a className="font-semibold text-gray-300">discord bots</a>,{" "}
              <a className="font-semibold text-gray-300">
                design, which of course can make your server look more
                attractive
              </a>
            </p>
            <div className="flex flex-col space-y-5 sm:flex-row sm:items-center sm:justify-center sm:space-x-4 sm:space-y-0 lg:justify-start">
              <a target="_blank" href="https://discord.gg/GYNcxGSQ4B">
                <button className="lg:px-13 mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-12 py-3 text-center text-sm font-semibold text-white shadow-md shadow-sky-400 drop-shadow-md delay-150 hover:bg-indigo-500 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 lg:py-4 dark:focus:ring-cyan-300">
                  <img src="/img/discord.png" className="mr-2 h-5 w-5" />
                  Join Our Server
                </button>
              </a>
              <a href="/FAQs">
                <button className="lg:px-13 mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-12 py-3 text-center text-sm font-semibold text-white shadow-md shadow-sky-400 drop-shadow-md delay-150 hover:bg-indigo-500 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 lg:py-4 dark:focus:ring-cyan-300">
                  <img src="/img/question.png" className="mr-2 h-5 w-5" />
                  FAQs
                </button>
              </a>
            </div>
          </div>
          <div className="flex w-full justify-center sm:flex md:flex">
            <div className="w-full justify-between">
              <span className="undrag pointer-events-none -top-[10vw] h-[29vw] items-center justify-between shadow-2xl">
                <Image 
                width="619"
                height="319"
                src="/img/banner2.jpg" 
                className="animation-timing-function w-full animate-fade-left rounded-lg drop-shadow-xl animate-alternate animate-fill-backwards animate-once animate-ease-in-out" 
                />
                {/* <img
                  width="600"
                  src="/img/banner2.jpg"
                  className="animation-timing-function w-full animate-fade-left rounded-lg drop-shadow-xl animate-alternate animate-fill-backwards animate-once animate-ease-in-out"
                /> */}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="py-14" />
      <animated.div ref={ref} style={springs}>
        <div className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
          <div className="flex flex-col items-center justify-center">
            <div className="rounded-xl bg-neutral-800 bg-gradient-to-br p-5 shadow-lg ring-2 ring-blue-500 hover:bg-neutral-800 hover:shadow-xl">
              <div className="">
                <h1 className="animateHeader mt-2 text-left text-lg font-semibold text-white/90">
                  Premier Crafty is a Market Server for your discord server and
                  user needs, we also provide other services such as Top Up
                  Diamond Mobile Legend and Premium App, please check the
                  Product Category to see some of the services we provide. Some
                  of the provisions that we apply include:
                </h1>
                <div className="mx-auto mt-6 flex justify-center">
                  <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                  <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                  <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
                </div>
                <p className="mt-5 list-inside text-left font-semibold text-white">
                  1. Shop Open Order from 9.00 AM - 22.00 PM
                  <div className="py-2"></div>
                  2. If the customer opens the ticket above our open order
                  hours, it will be responded or worked on the next day
                  <div className="py-2"></div>
                  3. Especially for discord・bot we do not accept projects that
                  harm other parties such as spamming, scamming, raids etc.
                  <div className="py-2"></div>
                  4. Please Open Ticket if you want to ask for more details or
                  are ready to make an order transaction
                </p>
              </div>
            </div>
          </div>
        </div>
      </animated.div>
      <div className="py-14" />
      <div className="py-20">
        <div className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center p-8 px-5 py-6 sm:grid-flow-col sm:grid-cols-2 sm:px-6 sm:py-5 md:grid-rows-1 md:flex-row">
          <div className="flex w-full sm:flex md:flex">
            <div className="md:full w-full">
              <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                <img width="600" src="/img/discordbot.png"></img>
              </span>
            </div>
          </div>
          <div className="row-start-2 mr-9 flex flex-col items-start justify-center py-6 sm:row-start-1 sm:py-5">
            <h1 className="leading-tighter text-4xl font-extrabold tracking-tighter md:text-5xl">
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Discord bot
              </span>
            </h1>
            <p className="text-black-500 mb-6 mt-4 text-lg font-semibold text-white antialiased">
              {" "}
              We serve custom discord bot with features choosen by customers.
            </p>
          </div>
        </div>

        <div className="py-10" />

        <div className="relative  mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center p-8 px-5 py-6 sm:grid-flow-col sm:grid-cols-2 sm:px-6 sm:py-5 md:grid-rows-1 md:flex-row">
          <div className="row-start-2 mr-9 flex flex-col items-start justify-center py-6 sm:row-start-1 sm:py-5">
            <h1 className="leading-tighter text-4xl font-extrabold tracking-tighter md:text-5xl">
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Source code
              </span>
            </h1>
            <p className="text-black-500 mb-6 mt-4 text-lg font-semibold text-white antialiased">
              {" "}
              We also serve discord bot source code with features choosen by
              customers. Completely made by us with our licence.
            </p>
          </div>
          <div className="flex w-full sm:flex md:flex">
            <div className="md:full w-full">
              <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                <img width="600" height="512" src="/img/dev.png"></img>
              </span>
            </div>
          </div>
        </div>
        {/* Akhir Source code */}
        <div className="py-10" />
        {/* Template code */}
        <div className="relative  mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center p-8 px-5 py-6 sm:grid-flow-col sm:grid-cols-2 sm:px-6 sm:py-5 md:grid-rows-1 md:flex-row">
          <div className="flex w-full sm:flex md:flex">
            <div className="md:full w-full">
              <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                <img width="600" height="512" src="/img/templatecode.png"></img>
              </span>
            </div>
          </div>
          <div className="row-start-2 mr-9 flex flex-col items-start justify-center py-6 sm:row-start-1 sm:py-5">
            <h1 className="leading-tighter text-4xl font-extrabold tracking-tighter md:text-5xl">
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Template code
              </span>
            </h1>
            <p className="text-black-500 mb-6 mt-4 text-lg font-semibold text-white antialiased">
              {" "}
              Template code mean ready to use to your discord bot, you can check
              from our official and particular bots.
            </p>
          </div>
        </div>
        {/* Akhir Template code */}
        <div className="py-10" />
        {/* Server Builder */}
        <div className="relative   mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center p-8 px-5 py-6 sm:grid-flow-col sm:grid-cols-2 sm:px-6 sm:py-5 md:grid-rows-1 md:flex-row">
          <div className="row-start-2 mr-9 flex flex-col items-start justify-center py-6 sm:row-start-1 sm:py-5">
            <h1 className="leading-tighter text-4xl font-extrabold tracking-tighter md:text-5xl">
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Server Builder
              </span>
            </h1>
            <p className="text-black-500 mb-6 mt-4 text-lg font-semibold text-white antialiased">
              {" "}
              You want to build a discord server but dont know how to setup? We
              can help you with experienced staff.
            </p>
          </div>
          <div className="flex w-full sm:flex md:flex">
            <div className="md:full w-full">
              <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                <img width="600" height="512" src="/img/discordbot.png"></img>
              </span>
            </div>
          </div>
        </div>
        {/* Akhir Server Builder */}
        <div className="py-10" />
        {/* Apps Premium */}
        <div className="relative   mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center p-8 px-5 py-6 sm:grid-flow-col sm:grid-cols-2 sm:px-6 sm:py-5 md:grid-rows-1 md:flex-row">
          <div className="flex w-full sm:flex md:flex">
            <div className="md:full w-full">
              <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                <img width="600" height="512" src="/img/premiumapp.png"></img>
              </span>
            </div>
          </div>
          <div className="row-start-2 mr-9 flex flex-col items-start justify-center py-6 sm:row-start-1 sm:py-5">
            <h1 className="leading-tighter text-4xl font-extrabold tracking-tighter md:text-5xl">
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Apps Premium
              </span>
            </h1>
            <p className="text-black-500 mb-6 mt-4 text-lg font-semibold text-white antialiased">
              You're watching a video or listening to a song through the media
              application but bothered by the number of ads? we can provide a
              variety of premium applications to free you from the many ads.
            </p>
          </div>
        </div>
        {/* Akhir Apps Premium */}
        <div className="py-10" />
        {/* Graphic Design */}
        <div className="relative   mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center p-8 px-5 py-6 sm:grid-flow-col sm:grid-cols-2 sm:px-6 sm:py-5 md:grid-rows-1 md:flex-row">
          <div className="row-start-2 mr-9 flex flex-col items-start justify-center py-6 sm:row-start-1 sm:py-5">
            <h1 className="leading-tighter text-4xl font-extrabold tracking-tighter md:text-5xl">
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Graphic Design
              </span>
            </h1>
            <p className="text-black-500 mb-6 mt-4 text-lg font-semibold text-white antialiased">
              If you need some graphic design for your discord server or any
              productions, we serve any design you need.
            </p>
          </div>
          <div className="flex w-full sm:flex md:flex">
            <div className="md:full w-full">
              <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                <img
                  width="600"
                  height="512"
                  src="/img/graphicdesign.png"
                ></img>
              </span>
            </div>
          </div>
        </div>
        {/* Akhir Graphic Design */}
      </div>

      <div className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
        <section className="rounded-lg bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 ring-2 ring-blue-500">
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
    </>
  );
}
