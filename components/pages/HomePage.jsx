"use client";

import icons from "@/lib/list_icons";
import stats from "@/lib/list_stats";
import Image from "next/image";
import testimonials from "@/lib/testimonials";
import Link from "next/link";
import Type from "../Type";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, useAnimation } from "framer-motion";

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <div className="mb-[16rem] mt-[8rem]">
      <div className="relative mx-auto mb-[7rem] grid grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
        <div className="container relative mx-auto flex flex-col-reverse gap-5 px-5 py-6 lg:grid lg:grid-cols-2">
          <div className="mt-5 flex animate-fade-right flex-col animate-alternate animate-fill-backwards animate-once animate-ease-in-out">
            <div className="leading-tighter mb-2 text-5xl font-extrabold tracking-tighter text-white md:text-5xl lg:text-7xl">
              Premier{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Crafty
              </span>
            </div>
            <div className="leading-tighter mb-2 w-max rounded-lg bg-white bg-gradient-to-r from-blue-500 to-teal-400 bg-cover px-3 text-2xl font-extrabold tracking-tighter text-white shadow-lg drop-shadow-lg hover:text-white md:text-4xl dark:bg-white">
              <Type />
            </div>
            <div className="leading-tighter mb-4 mt-4 text-xl tracking-tighter text-gray-300 antialiased">
              <div className="font-semibold text-gray-300">
                Welcome to Premier Crafty. Crafting your needed with heart.
                Available for building Discord Server, Bots Discord, Website
                Design, etc. More to know about Premier Crafty? Join our discord
                server, click Link below!
              </div>
            </div>
            <div className="flex flex-col justify-start space-y-5 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
                <button className="duration-400 inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                  <Image
                    alt=""
                    width={50}
                    height={50}
                    src="/img/discord.webp"
                    className="mr-2 h-5 w-5"
                  />
                  Join Our Server
                </button>
              </Link>
              <Link target="_blank" href="/faq">
                <button className="duration-400 inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                  <Image
                    alt=""
                    width={50}
                    height={50}
                    src="/img/question.webp"
                    className="mr-2 h-5 w-5"
                  />
                  FAQs
                </button>
              </Link>
            </div>
          </div>

          <div className="undrag animation-timing-function pointer-events-none mx-auto w-full animate-fade-left rounded-xl shadow-md drop-shadow-md animate-alternate animate-fill-backwards animate-once animate-ease-in-out">
            <Image
              alt=""
              height="900"
              width="900"
              src="/img/banner2.webp"
              className="w-full rounded-xl shadow-md drop-shadow-md"
            />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{
          y: 0,
          opacity: 1,
          transition: { duration: 0.7, delay: 0.4 },
        }}
        className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-20 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5"
      >
        <div className="flex flex-col items-center justify-center">
          <div className="rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 p-5 ring-4 ring-blue-500">
            <div className="">
              <h1 className="animateHeader mt-2 text-left text-lg font-semibold text-white/90">
                Premier Crafty is a Market Server for your discord server and
                user needs, we also provide other services such as Top Up
                Diamond Mobile Legend and Premium App, please check the Product
                Category to see some of the services we provide. Some of the
                provisions that we apply include:
              </h1>
              <div className="mx-auto mt-6 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
              </div>
              <div className="mt-5 list-inside text-left font-semibold text-white">
                <p className="py-2">
                  1. Store open from 9 a.m to 10 p.m (GMT+7)
                </p>
                <p className="py-2">
                  2. Open{" "}
                  <Link
                    target="_blank"
                    href="https://discord.com/channels/921023335356313600/1254993120383467561"
                  >
                    <span className="text-indigo-500">⁠⠇🎫.ticket</span>{" "}
                  </Link>
                  to ask about product or ordered.
                </p>
                <p className="py-2">
                  3. If you Open{" "}
                  <Link
                    target="_blank"
                    href="https://discord.com/channels/921023335356313600/1254993120383467561"
                  >
                    <span className="text-indigo-500">⁠⠇🎫.ticket</span>{" "}
                  </Link>
                  outside working hours, our staff wil reply in next day or on
                  duty hours.
                </p>
                <p className="py-2">
                  4. Premier Crafty reject all bots for project spamming,
                  scamming, raiding etc
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <section className="mb-[22rem] mt-[17rem]">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{
            y: 0,
            opacity: 1,
            transition: { duration: 0.7, delay: 0.4 },
          }}
          className="mx-auto max-w-screen-xl px-4 md:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-4xl font-semibold text-white sm:text-4xl lg:text-4xl">
              CRAFTING YOUR DREAM with{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                PREMIER CRAFTY
              </span>
              . SOLVING with HEART.
            </h3>
          </div>
          <div className="mt-12">
            <ul className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              {stats.map((item, idx) => (
                <li
                  key={idx}
                  className="duration-400 relative w-full transform rounded-lg bg-indigo-50 px-10 py-4 text-center transition hover:-translate-y-1 hover:bg-indigo-100 active:bg-indigo-300 sm:w-auto"
                >
                  <h4 className="text-4xl font-semibold text-indigo-500">
                    {item.data}
                  </h4>
                  <p className="mt-3 font-medium text-gray-500">{item.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      <div className="wrapper">
        <div className="wrapper container mx-auto">
          <div className="content pt-30 lg:pt-53 relative mx-auto">
            {icons.map(({ title, image, description }, i) => {
              const alt = title.toLowerCase().replace(" ", "_") + "_image";
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{
                    y: 0,
                    opacity: 1,
                    transition: { duration: 0.7, delay: 0.6 },
                  }}
                  className="image-alignment 3xl:px-0 lg:pb-50 gap-25 flex grid-flow-row-dense grid-cols-12 flex-col px-6 pb-32 selection:animate-fade-up selection:animate-delay-1000 md:px-10 lg:grid lg:items-center "
                >
                  <div
                    className={cn(
                      "col-span-5",
                      `${isEven ? "" : "lg:order-1"}`,
                    )}
                  >
                    <Image
                      alt={alt}
                      width={500}
                      height={500}
                      draggable="false"
                      loading="lazy"
                      src={image}
                      className="pointer-events-auto mx-auto w-auto md:max-w-[500px] lg:w-full"
                    />
                  </div>

                  <div
                    className={`order-0 relative col-span-7 mt-7 flex flex-col lg:mt-1`}
                  >
                    <div className="relative flex items-center">
                      <h2 className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-3xl font-semibold text-transparent md:text-3xl lg:text-6xl">
                        {title}
                      </h2>
                    </div>
                    <p className="mt-2 text-xl font-semibold text-white opacity-75">
                      {description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <section className="mb-[22rem] mt-[17rem]">
        <div className="mx-auto max-w-screen-2xl px-4 md:px-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-[2rem] mt-[3rem] text-center text-4xl font-semibold capitalize text-white shadow-black lg:text-7xl">
              public testifying about{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                our works
              </span>
            </h2>
            <ul>
              {testimonials.map((item, idx) =>
                currentTestimonial == idx ? (
                  <li key={idx}>
                    <figure>
                      <blockquote>
                        <p className="text-xl font-semibold text-white sm:text-2xl">
                          “{item.quote}“
                        </p>
                      </blockquote>
                      <div className="mt-6">
                        <Image
                          alt={" "}
                          height={500}
                          width={500}
                          draggable="false"
                          loading="lazy"
                          src={item.avatar}
                          className="mx-auto h-16 w-16 rounded-full"
                        />
                        <div className="mt-3">
                          <span className="block font-semibold text-gray-500">
                            {item.name}
                          </span>
                        </div>
                      </div>
                    </figure>
                  </li>
                ) : (
                  ""
                ),
              )}
            </ul>
          </div>
          <div className="mt-9">
            <ul className="flex justify-center gap-x-3">
              {testimonials.map((item, idx) => (
                <li key={idx}>
                  <button
                    className={`h-2.5 w-2.5 rounded-full ring-indigo-600 ring-offset-2 duration-150 focus:ring ${currentTestimonial == idx ? "bg-indigo-600" : "bg-gray-300"}`}
                    onClick={() => setCurrentTestimonial(idx)}
                  ></button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{
          y: 0,
          opacity: 1,
          transition: { duration: 0.7, delay: 0.4 },
        }}
        className="mb-[22rem] mt-[17rem]"
      >
        <h2 className="animate-flip-up text-center text-4xl font-semibold capitalize text-white shadow-black animate-normal animate-once animate-ease-in lg:text-7xl dark:text-white">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
            Questions
          </span>
        </h2>

        <div className="mx-auto mb-2 mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
        </div>

        <div className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-20 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
          <section className="w-full rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 ring-4 ring-blue-500">
            <div className="container mx-auto flex flex-col justify-center px-4 py-8 md:p-8">
              <p className="mb-8 mt-4 text-gray-400 dark:text-gray-400">
                FAQs Source Code
              </p>

              <div className="space-y-4">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What is Source Code?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-white/70">
                        Source Code is a pure code that has been made in such a
                        way and its logic by the{" "}
                        <span className="text-purple-600 hover:underline dark:text-purple-500">
                          Premier Crafty
                        </span>{" "}
                        and{" "}
                        <span className="text-purple-600 hover:underline dark:text-purple-500">
                          Dev Raiden
                        </span>{" "}
                        team.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>
                      Can I get a source code?
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-white/70">
                        Of course you can, you can request to get a source code
                        if you buy a discord bot product that we sell. And also
                        you must obey the applicable regulations if you want to
                        get a source code.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>
                      Are there additional costs if you take the source code?
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-white/70">
                        There, you can ask further questions on the ticket that
                        you will make later.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </section>
        </div>
      </motion.div>

      <div className="lg:px-30 my-15 relative mx-auto flex h-auto w-full max-w-screen-xl flex-row items-center justify-start rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 p-1 shadow-md shadow-black ring-4 ring-blue-500 lg:my-40 lg:h-56">
        <div className="flex w-full flex-col items-center justify-center py-5 text-center lg:mx-4 lg:w-auto lg:flex-none lg:p-7 lg:py-16 lg:text-left">
          <iframe
            src="https://discord.com/widget?id=921023335356313600&theme=dark"
            width="430"
            height="500"
            allowtransparency="true"
            sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            className="mb-5 rounded-xl shadow-xl shadow-black lg:hidden"
          ></iframe>
          <div className="line-clamp-5 text-3xl font-semibold text-white lg:text-2xl">
            Join Our Discord and get informations about Our Products.
          </div>
          <p className="text-md line-clamp-5 font-medium text-gray-500">
            Craft Your Creativity, Cheap, Choosen, Accurately
          </p>
          <div className="mt-5 flex flex-col justify-start space-y-5 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
              <button className="duration-400 inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                <Image
                  alt=""
                  width={50}
                  height={50}
                  src="/img/discord.png"
                  className="mr-2 h-5 w-5"
                />
                Start Joining Our Discord
              </button>
            </Link>
            <Link target="_blank" href="/faq">
              <button className="duration-400 inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                <Image
                  alt=""
                  width={50}
                  height={50}
                  src="/img/question.webp"
                  className="mr-2 h-5 w-5"
                />
                FAQs
              </button>
            </Link>
            <Link target="_blank" href="/contactus">
              <button className="duration-400 inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
                🗯️ Contact Us
              </button>
            </Link>
          </div>
        </div>
        <iframe
          src="https://discord.com/widget?id=921023335356313600&theme=dark"
          width="350"
          height="500"
          allowtransparency="true"
          sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
          className="perspective-right pointer-events-auto mx-auto hidden w-auto rounded-xl shadow-xl shadow-blue-500 ring-4 ring-blue-300 md:max-w-[500px] lg:block lg:w-full"
        ></iframe>
      </div>
    </div>
  );
}
