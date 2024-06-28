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

        <p className="lg:text-1xl mx-auto mt-6 max-w-2xl animate-flip-up text-center text-2xl font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
          We guarantee and protect the privacy and security of your data by
          using the latest and best technology.
        </p>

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

        <div className="mt-10 grid h-auto w-full grid-cols-1 place-content-center items-center justify-evenly justify-items-center gap-10 rounded-lg duration-300 ease-out sm:grid-cols-2 md:grid-cols-2 lg:mt-0 lg:grid-cols-2 lg:items-start xl:grid-cols-2">
          {/* Public Bot */}
          <div className="w-full max-w-lg overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div className="h-66 relative mx-4 mt-4 overflow-hidden rounded-xl">
              <Image
                src="/img/cloudvps.png"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover shadow-xl shadow-black"
              />
            </div>
            <div className="px-6 py-4">
              <h3 className="mb-2 text-center text-xl font-bold text-indigo-500">
                Public Bot
              </h3>
              <p className="text-center text-base text-white">
                ⏰ <span className="text-lg font-semibold">Rp50.000</span>
                <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /month
                </span>
                <br />⏰{" "}
                <span className="text-lg font-semibold">Rp100.000</span>
                <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /2 month
                </span>
              </p>
            </div>
            <div className="p-6 pt-0">
              <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
                <div className="flex justify-center">
                  <button
                    className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                    type="button"
                  >
                    <Tippy content="Add to Cart" animation="fade" arrow={false}>
                      <div className="font-semibold">Add to Cart</div>
                    </Tippy>
                  </button>
                </div>
              </Link>
            </div>
          </div>
          {/* Akhir Public Bot */}

          {/* Private Bot */}
          <div className="w-full max-w-lg overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div className="h-66 relative mx-4 mt-4 overflow-hidden rounded-xl drop-shadow-xl">
              <Image
                src="/img/cloudvps.png"
                alt="Card Image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>
            <div className="px-6 py-4">
              <h3 className="mb-2 text-center text-xl font-bold text-indigo-500">
                Private Bot
              </h3>
              <p className="text-center text-base text-white">
                ⏰ <span className="text-lg font-semibold">Rp35.000</span>
                <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /month
                </span>
                <br />⏰ <span className="text-lg font-semibold">Rp60.000</span>
                <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /2 month
                </span>
              </p>
            </div>
            <div className="p-6 pt-0">
              <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
                <div className="flex justify-center">
                  <button
                    className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                    type="button"
                  >
                    <Tippy content="Add to Cart" animation="fade" arrow={false}>
                      <div className="font-semibold">Add to Cart</div>
                    </Tippy>
                  </button>
                </div>
              </Link>
            </div>
          </div>
          {/* Akhir Private Bot */}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-3xl py-20">
        <div className="my-11 w-full">
          <div className="w-full justify-center md:flex">
            <Image
              src="/img/keranjang2.png"
              alt="Card Image"
              width={500}
              height={500}
              className="h-57 w-57 object-cover"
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
        <div className="flex aspect-square h-fit flex-col rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-md">
          <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-xl drop-shadow-md">
            <Image
              src="/img/productserverbuilder.jpg"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                BUILDER SERVER DISCORD
              </p>
            </div>
          </div>
          <div className="p-6 pt-0">
            <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
              <div className="flex justify-center">
                <button
                  className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                  type="button"
                >
                  <Tippy content="Add to Cart" animation="fade" arrow={false}>
                    <div className="font-semibold">Add to Cart</div>
                  </Tippy>
                </button>
              </div>
            </Link>
          </div>
        </div>

        <div className="relative flex aspect-square flex-col rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-md">
          <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-xl drop-shadow-md">
            <Image
              src="/img/welcomeimage.jpg"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                DISCORD WELCOMER BOT
              </p>
              {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
            </div>
          </div>
          <div className="p-6 pt-0">
            <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
              <div className="flex justify-center">
                <button
                  className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                  type="button"
                >
                  <Tippy content="Add to Cart" animation="fade" arrow={false}>
                    <div className="font-semibold">Add to Cart</div>
                  </Tippy>
                </button>
              </div>
            </Link>
          </div>
        </div>

        <div className="relative flex aspect-square flex-col rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-md">
          <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-xl drop-shadow-md">
            <Image
              src="/img/invitetracker.jpg"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                DISCORD INVITE TRACKER BOT
              </p>
              {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
            </div>
          </div>
          <div className="p-6 pt-0">
            <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
              <div className="flex justify-center">
                <button
                  className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                  type="button"
                >
                  <Tippy content="Add to Cart" animation="fade" arrow={false}>
                    <div className="font-semibold">Add to Cart</div>
                  </Tippy>
                </button>
              </div>
            </Link>
          </div>
        </div>

        <div className="relative flex aspect-square flex-col rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-md">
          <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-xl drop-shadow-md">
            <Image
              src="/img/levelingbot.jpg"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                DISCORD LEVELING BOT
              </p>
            </div>
          </div>
          <div className="p-6 pt-0">
            <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
              <div className="flex justify-center">
                <button
                  className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                  type="button"
                >
                  <Tippy content="Add to Cart" animation="fade" arrow={false}>
                    <div className="font-semibold">Add to Cart</div>
                  </Tippy>
                </button>
              </div>
            </Link>
          </div>
        </div>

        <div className="relative flex aspect-square flex-col rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-md">
          <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-xl drop-shadow-md">
            <Image
              src="/img/owocash.jpg"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                DISCORD BOT OWO - Cowoncy
              </p>
            </div>
          </div>
          <div className="p-6 pt-0">
            <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
              <div className="flex justify-center">
                <button
                  className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                  type="button"
                >
                  <Tippy content="Add to Cart" animation="fade" arrow={false}>
                    <div className="font-semibold">Add to Cart</div>
                  </Tippy>
                </button>
              </div>
            </Link>
          </div>
        </div>

        <div className="relative flex aspect-square flex-col rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-md">
          <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 bg-clip-border text-white shadow-xl drop-shadow-md">
            <Image
              src="/img/giveawaysbot.jpg"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                DISCORD GIVEAWAY BOT
              </p>
              {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
            </div>
          </div>
          <div className="p-6 pt-0">
            <Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
              <div className="flex justify-center">
                <button
                  className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                  type="button"
                >
                  <Tippy content="Add to Cart" animation="fade" arrow={false}>
                    <div className="font-semibold">Add to Cart</div>
                  </Tippy>
                </button>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
