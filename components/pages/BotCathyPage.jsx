"use client";

import fitur from "@/lib/list/list_fitur_bot";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Card(data, i) {
  const { title, image, description } = data;

  const iconsRef = React.useRef(null);
  const inViewRef = useInView(iconsRef, { once: true });

  const alt = title.toLowerCase().replace(" ", "_") + "_image";
  const isEven = i % 2 === 0;

  return (
    <div
      ref={iconsRef}
      key={i}
      className="image-alignment 3xl:px-0 pb-30 flex grid-flow-row-dense grid-cols-12 flex-col gap-20 px-8 pb-32 md:px-10 lg:grid lg:items-center lg:pb-48"
    >
      <div
        className={cn(
          `col-span-5 ${isEven ? "" : "lg:order-1"}`,
          "transition-transform duration-500 ease-in-out",
          inViewRef ? `visible translate-y-0` : `invisible translate-y-[100px]`,
        )}
      >
        <Image
          alt={alt}
          width={500}
          height={500}
          draggable="false"
          loading="lazy"
          src={image}
          className="pointer-events-auto mx-auto w-auto rounded-xl drop-shadow-lg md:max-w-[500px] lg:w-full"
        />
      </div>

      <div
        className={cn(
          "relative col-span-7 mt-7 flex flex-col lg:mt-1",
          "transition-transform duration-500 ease-in-out",
          inViewRef ? `visible translate-y-0` : `invisible translate-y-[100px]`,
        )}
      >
        <h2 className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-3xl font-semibold text-transparent md:text-3xl lg:text-6xl">
          {title}
        </h2>
        <p className="mt-2 text-xl font-semibold text-white opacity-75">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function BotCathy() {
  return (
    <div className="py-12">
      <div className="relative mx-auto grid grid-flow-row grid-cols-1 items-center sm:grid-flow-col sm:grid-cols-1 md:grid-rows-1 md:px-5">
        <div className="container mx-auto">
          <div className="flex flex-col-reverse items-center justify-center gap-5 px-5 py-6 lg:grid lg:grid-cols-2">
            <div className="relative mt-5 flex flex-col">
              <h1 className="leading-tighter mb-3 text-5xl font-extrabold tracking-tighter text-white">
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
                <Link
                  target="_blank"
                  href="https://discord.gg/CV5WQuWf9G"
                >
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
      </div>

      <div className="h-auto bg-black/20">
        <div className="rounded-sm pt-20">
          <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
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
          </div>
          <div className="wrapper container mx-auto">
            <div className="content pt-31 lg:pt-53 relative mx-auto">
              {fitur.map(Card)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
