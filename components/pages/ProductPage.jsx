"use client";

import Tippy from "@tippyjs/react";
import Image from "next/image";
import Link from "next/link";

export default function Product() {
  return (
    <div className="mb-[16rem] mt-[15rem]">
      <div className="my-[10rem]">
        <h1 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-5xl dark:text-white">
          Our Products
        </h1>

        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
        </div>

        <div className="lg:text-1xl mx-auto mt-6 max-w-2xl animate-flip-up text-center text-2xl font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
          We guarantee and protect the privacy and security of your data by
          using the latest and best technology.
        </div>

        <div className="mx-auto mt-10 max-w-3xl py-20">
          <div className="my-11 w-full">
            <div className="w-full justify-center md:flex">
              <Image
                src="/img/hosting.png"
                alt="Hosting Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>
          </div>

          <h1 className="text-center text-2xl font-semibold capitalize text-white lg:text-3xl dark:text-white">
            Hosting Bot
          </h1>

          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
          </div>
        </div>

        <div className="mt-10 grid h-auto w-full grid-cols-1 place-content-center items-center justify-evenly justify-items-center rounded-lg duration-300 ease-out sm:grid-cols-2 md:grid-cols-2 lg:mt-0 lg:grid-cols-2 lg:items-start xl:grid-cols-2">
          {/* Public Bot */}
          <div className="flex h-screen w-full items-center justify-center">
            <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
              <div>
                <Image
                  src="/img/cloudvps.png"
                  alt="Card Image"
                  width={500}
                  height={500}
                  className="h-59 w-59 object-cover"
                />
              </div>

              <div className="mt-4 flex flex-col gap-1 px-4">
                <h2 className="text-lg font-semibold text-indigo-500">
                  Public Bot
                </h2>
                <span className="text-lg font-semibold">
                  Rp50.000
                  <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                    /month
                  </span>
                </span>
                <span className="text-lg font-semibold">
                  Rp100.000
                  <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                    /2 month
                  </span>
                </span>
              </div>

              <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
                <Link target="_blank" href="/contactus">
                  <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                    <span className="text-base">Add to Cart</span>
                  </button>
                </Link>
              </div>
            </article>
          </div>
          {/* Akhir Public Bot */}

          {/* Private Bot */}
          <div className="flex h-screen w-full items-center justify-center">
            <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
              <div>
                <Image
                  src="/img/cloudvps.png"
                  alt="Card Image"
                  width={500}
                  height={500}
                  className="h-59 w-59 object-cover"
                />
              </div>

              <div className="mt-4 flex flex-col gap-1 px-4">
                <h2 className="text-lg font-semibold text-indigo-500">
                  Private Bot
                </h2>
                <span className="text-lg font-semibold">
                  Rp35.000
                  <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                    /month
                  </span>
                </span>
                <span className="text-lg font-semibold">
                  Rp60.000
                  <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                    /2 month
                  </span>
                </span>
              </div>

              <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
                <Link target="_blank" href="/contactus">
                  <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                    <span className="text-base">Add to Cart</span>
                  </button>
                </Link>
              </div>
            </article>
          </div>
          {/* Akhir Private Bot */}
        </div>
      </div>
      <div className="mt-15 mx-auto max-w-3xl py-20">
        <div className="my-11 w-full">
          <div className="w-full justify-center md:flex">
            <Image
              src="/img/keranjang2.png"
              alt="Card Image"
              width={400}
              height={400}
              className="h-50 w-50 object-cover"
            />
          </div>
        </div>

        <h1 className="text-center text-2xl font-semibold capitalize text-white lg:text-3xl dark:text-white">
          Shop Showcase
        </h1>

        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3">
        {/* BUILDER SERVER DISCORD */}
        <div className="flex h-screen w-full items-center justify-center">
          <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div>
              <Image
                src="/img/productserverbuilder.jpg"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-4">
              <h2 className="text-lg font-semibold text-indigo-500">
                SERVER BUILDER DISCORD
              </h2>
            </div>

            <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
              <Link target="_blank" href="/contactus">
                <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                  <span className="text-base">Add to Cart</span>
                </button>
              </Link>
            </div>
          </article>
        </div>
        {/* AKHIR BUILDER SERVER DISCORD */}

        {/* DISCORD WELCOMER BOT */}
        <div className="flex h-screen w-full items-center justify-center">
          <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div>
              <Image
                src="/img/welcomeimage.jpg"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-4">
              <h2 className="text-lg font-semibold text-indigo-500">
                DISCORD WELCOMER BOT
              </h2>
            </div>

            <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
              <Link target="_blank" href="/contactus">
                <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                  <span className="text-base">Add to Cart</span>
                </button>
              </Link>
            </div>
          </article>
        </div>
        {/* AKHIR DISCORD WELCOMER BOT */}

        {/* DISCORD INVITE TRACKER BOT */}
        <div className="flex h-screen w-full items-center justify-center">
          <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div>
              <Image
                src="/img/invitetracker.jpg"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-4">
              <h2 className="text-lg font-semibold text-indigo-500">
                DISCORD INVITE TRACKER BOT
              </h2>
            </div>

            <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
              <Link target="_blank" href="/contactus">
                <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                  <span className="text-base">Add to Cart</span>
                </button>
              </Link>
            </div>
          </article>
        </div>
        {/* AKHIR DISCORD INVITE TRACKER BOT */}

        {/* DISCORD LEVELING BOT */}
        <div className="flex h-screen w-full items-center justify-center">
          <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div>
              <Image
                src="/img/levelingbot.jpg"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-4">
              <h2 className="text-lg font-semibold text-indigo-500">
                DISCORD LEVELING BOT
              </h2>
            </div>

            <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
              <Link target="_blank" href="/contactus">
                <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                  <span className="text-base">Add to Cart</span>
                </button>
              </Link>
            </div>
          </article>
        </div>
        {/* AKHIR DISCORD LEVELING BOT */}

        {/* DISCORD BOT OWO - Cowoncy */}
        <div className="flex h-screen w-full items-center justify-center">
          <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div>
              <Image
                src="/img/owocash.jpg"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-4">
              <h2 className="text-lg font-semibold text-indigo-500">
                DISCORD BOT OWO - Cowoncy
              </h2>
            </div>

            <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
              <Link target="_blank" href="/contactus">
                <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                  <span className="text-base">Add to Cart</span>
                </button>
              </Link>
            </div>
          </article>
        </div>
        {/* AKHIR DISCORD BOT OWO - Cowoncy */}

        {/* DISCORD GIVEAWAY BOT */}
        <div className="flex h-screen w-full items-center justify-center">
          <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div>
              <Image
                src="/img/giveawaysbot.jpg"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-4">
              <h2 className="text-lg font-semibold text-indigo-500">
                DISCORD GIVEAWAY BOT
              </h2>
            </div>

            <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
              <Link target="_blank" href="/contactus">
                <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                  <span className="text-base">Add to Cart</span>
                </button>
              </Link>
            </div>
          </article>
        </div>
        {/* AKHIR DISCORD GIVEAWAY BOT */}
      </div>
    </div>
  );
}
