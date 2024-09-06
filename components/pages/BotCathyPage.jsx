"use client";

import Image from "next/image";
import fitur from "@/lib/fiturbot";
import Link from "next/link";
import React, { useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

export default function BotCathy() {
  return (
    <div className="mb-[16rem] mt-[9rem]">
      <div className="relative mx-auto mb-[7rem] grid grid-flow-row grid-cols-1 items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:px-5">
        <div className="container relative mx-auto flex flex-col-reverse gap-5 px-5 py-6 lg:grid lg:grid-cols-2">
          <div className="mt-5 flex flex-col">
            <h1 className="leading-tighter mb-3 text-4xl font-extrabold tracking-tighter text-white md:text-5xl lg:text-7xl">
              Time to add Cathy to{" "}
              <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                your server
              </span>
              .
            </h1>
            <p className="leading-tighter mb-3 mt-2 text-lg font-semibold tracking-tighter text-gray-300 antialiased">
              Multipurpose discord bot using English, helpful for your server
              events and daily activities
            </p>

            <div className="flex flex-col justify-start space-y-5 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link
                target="_blank"
                href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot"
              >
                <button className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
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
                <button className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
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
          <div className="flex w-full justify-center">
            <Image
              height="320"
              width="320"
              alt="cathy-img"
              src="/img/cattyyy.png"
              className="rounded-lg drop-shadow-xl"
            />
          </div>
        </div>
      </div>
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

          <div className="wrapper container mx-auto">
            <div className="content pt-31 lg:pt-53 relative mx-auto">
              {fitur.map(({ title, image, description }, i) => {
                const alt = title.toLowerCase().replace(" ", "_") + "_image";
                const isEven = i % 2 === 0;

                // Create a control and view hook for animation
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const controls = useAnimation();
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const ref = React.useRef(null);
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const inView = useInView(ref, { once: true });

                // eslint-disable-next-line react-hooks/rules-of-hooks
                useEffect(() => {
                  if (inView) {
                    controls.start({ opacity: 1, x: 0 });
                  } else {
                    controls.start({ opacity: 0, x: isEven ? -100 : 100 });
                  }
                }, [inView, controls, isEven]);

                return (
                  <div
                    key={i}
                    className="image-alignment 3xl:px-0 lg:pb-50 pb-30 flex grid-flow-row-dense grid-cols-12 flex-col gap-20 px-8 md:px-10 lg:grid lg:items-center"
                  >
                    <motion.div
                      ref={ref}
                      className={`col-span-5 ${isEven ? "" : "lg:order-1"}`}
                      initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                      animate={controls}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <Image
                        alt={alt}
                        width={500}
                        height={500}
                        draggable="false"
                        loading="lazy"
                        src={image}
                        className="pointer-events-auto mx-auto w-auto rounded-xl shadow-lg shadow-blue-500/50 drop-shadow-lg md:max-w-[500px] lg:w-full"
                      />
                    </motion.div>

                    <div className="order-0 relative col-span-7 mt-7 flex flex-col lg:mt-1">
                      <h2 className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-3xl font-semibold text-transparent md:text-3xl lg:text-6xl">
                        {title}
                      </h2>
                      <p className="mt-2 text-xl font-semibold text-white opacity-75">
                        {description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
