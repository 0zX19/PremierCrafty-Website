import React from "react";
import Image from "next/image";
import Link from "next/link";
import Tippy from "@tippyjs/react";
import { BsDiscord } from "react-icons/bs";

export default function Product() {
  return (
    <>
      <div className="py-20" />
      <div>
        <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
          Our Products
        </h1>

        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
        </div>
        <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-gray-500 animate-normal animate-once animate-ease-in dark:text-gray-300">
          We guarantee and protect the privacy and security of your data by
          using the latest and best technology.
        </p>
        <div className="mx-auto mt-8 max-w-3xl py-20">
          <div className="my-11 w-full">
            <div className="w-full justify-center md:flex">
              <img width="500" className="rounded-lg" src="/img/hosting.png" />
            </div>
          </div>
          <h1 className="text-center text-2xl font-semibold capitalize text-white lg:text-3xl dark:text-white">
            Hosting Bot
          </h1>
          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
          </div>
        </div>
        <div className="mt-5 grid h-auto w-full grid-cols-1 place-content-center items-center justify-evenly justify-items-center gap-10 rounded-lg duration-300 ease-out sm:grid-cols-2 md:grid-cols-2 lg:mt-0 lg:grid-cols-2 lg:items-start xl:grid-cols-2">
          {/* Public Bot */}
          <div className="w-full max-w-lg overflow-hidden  rounded bg-neutral-800/10 shadow-lg hover:bg-neutral-800/20">
            <div className="h-66 relative mx-4 mt-4 overflow-hidden rounded-xl drop-shadow-xl">
              <img
                src="/img/cloudvps.png"
                alt="card-image"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="px-6 py-4">
              <h3 className="mb-2 text-center text-xl font-bold text-indigo-500">
                Public Bot
              </h3>
              <p className="text-center text-base text-white">
                ⏰ <a className="text-lg font-semibold">Rp50.000</a>
                <a className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /month
                </a>
                <br />⏰ <a className="text-lg font-semibold">Rp100.000</a>
                <a className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /2 month
                </a>
              </p>
            </div>
            <div className="px-6 pb-2 pt-4">
              <a
                target="_blank"
                rel="norefferer"
                href="https://discord.gg/GYNcxGSQ4B"
              >
                <div className="mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:focus:ring-cyan-800">
                  <BsDiscord className="mr-3" />
                  Add to Cart
                  <svg
                    aria-hidden="true"
                    className="-mr-1 ml-2 h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </div>
              </a>
            </div>
          </div>
          {/* Akhir Public Bot */}

          {/* Private Bot */}
          <div className="w-full max-w-lg overflow-hidden  rounded bg-neutral-800/10 shadow-lg hover:bg-neutral-800/20">
            <div className="h-66 relative mx-4 mt-4 overflow-hidden rounded-xl drop-shadow-xl">
              <img
                src="/img/cloudvps.png"
                alt="card-image"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="px-6 py-4">
              <h3 className="mb-2 text-center text-xl font-bold text-indigo-500">
                Private Bot
              </h3>
              <p className="text-center text-base text-white">
                ⏰ <a className="text-lg font-semibold">Rp35.000</a>
                <a className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /month
                </a>
                <br />⏰ <a className="text-lg font-semibold">Rp60.000</a>
                <a className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                  /2 month
                </a>
              </p>
            </div>
            <div className="px-6 pb-2 pt-4">
              <a
                target="_blank"
                rel="norefferer"
                href="https://discord.gg/GYNcxGSQ4B"
              >
                <div className="mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:focus:ring-cyan-800">
                  <BsDiscord className="mr-3" />
                  Add to Cart
                  <svg
                    aria-hidden="true"
                    className="-mr-1 ml-2 h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20 py-20"></div>
      <div>
        <div className="mx-auto mt-8 max-w-3xl py-20">
          <div className="my-11 w-full">
            <div className="w-full justify-center md:flex">
              <img
                width="500"
                className="rounded-lg"
                src="/img/keranjang2.png"
              />
            </div>
          </div>
          <h1 className="text-center text-2xl font-semibold capitalize text-white lg:text-3xl dark:text-white">
            Shop Showcase
          </h1>
          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3">
          <div className="flex aspect-square h-fit flex-col rounded bg-white bg-clip-border text-gray-700 shadow-md">
            <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-white bg-clip-border text-gray-700 drop-shadow-xl">
              <img
                src="/img/productserverbuilder.jpg"
                alt="card-image"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                  BUILDER SERVER DISCORD
                </p>
                {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
              </div>
            </div>
            <div className="p-6 pt-0">
              <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-blue-gray-900 block w-full select-none rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-none shadow-gray-900/10 transition-all hover:scale-105 hover:bg-gradient-to-bl hover:shadow-none hover:shadow-gray-900/20 focus:scale-105 focus:opacity-[0.85] focus:shadow-none focus:outline-none focus:ring-4 focus:ring-cyan-300 active:scale-100 active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none dark:focus:ring-cyan-800"
                  type="button"
                >
                  Add to Cart
                </button>
              </a>
            </div>
          </div>

          <div className="relative flex aspect-square flex-col rounded bg-white bg-clip-border text-gray-700 shadow-md">
            <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-white bg-clip-border text-gray-700 drop-shadow-xl">
              <img
                src="/img/welcomeimage.jpg"
                alt="card-image"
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
              <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-blue-gray-900 block w-full select-none rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-none shadow-gray-900/10 transition-all hover:scale-105 hover:bg-gradient-to-bl hover:shadow-none hover:shadow-gray-900/20 focus:scale-105 focus:opacity-[0.85] focus:shadow-none focus:outline-none focus:ring-4 focus:ring-cyan-300 active:scale-100 active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none dark:focus:ring-cyan-800"
                  type="button"
                >
                  Add to Cart
                </button>
              </a>
            </div>
          </div>

          <div className="relative flex aspect-square flex-col rounded bg-white bg-clip-border text-gray-700 shadow-md">
            <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-white bg-clip-border text-gray-700 drop-shadow-xl">
              <img
                src="/img/invitetracker.jpg"
                alt="card-image"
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
              <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-blue-gray-900 block w-full select-none rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-none shadow-gray-900/10 transition-all hover:scale-105 hover:bg-gradient-to-bl hover:shadow-none hover:shadow-gray-900/20 focus:scale-105 focus:opacity-[0.85] focus:shadow-none focus:outline-none focus:ring-4 focus:ring-cyan-300 active:scale-100 active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none dark:focus:ring-cyan-800"
                  type="button"
                >
                  Add to Cart
                </button>
              </a>
            </div>
          </div>

          <div className="relative flex aspect-square flex-col rounded bg-white bg-clip-border text-gray-700 shadow-md">
            <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-white bg-clip-border text-gray-700 drop-shadow-xl">
              <img
                src="/img/levelingbot.jpg"
                alt="card-image"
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
              <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-blue-gray-900 block w-full select-none rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-none shadow-gray-900/10 transition-all hover:scale-105 hover:bg-gradient-to-bl hover:shadow-none hover:shadow-gray-900/20 focus:scale-105 focus:opacity-[0.85] focus:shadow-none focus:outline-none focus:ring-4 focus:ring-cyan-300 active:scale-100 active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none dark:focus:ring-cyan-800"
                  type="button"
                >
                  Add to Cart
                </button>
              </a>
            </div>
          </div>

          <div className="relative flex aspect-square flex-col rounded bg-white bg-clip-border text-gray-700 shadow-md">
            <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-white bg-clip-border text-gray-700 drop-shadow-xl">
              <img
                src="/img/owocash.jpg"
                alt="card-image"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-blue-gray-900 block font-sans text-base font-medium leading-relaxed antialiased">
                  DISCORD BOT OWO - Cowoncy / Owokes / Owocash
                </p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-blue-gray-900 block w-full select-none rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-none shadow-gray-900/10 transition-all hover:scale-105 hover:bg-gradient-to-bl hover:shadow-none hover:shadow-gray-900/20 focus:scale-105 focus:opacity-[0.85] focus:shadow-none focus:outline-none focus:ring-4 focus:ring-cyan-300 active:scale-100 active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none dark:focus:ring-cyan-800"
                  type="button"
                >
                  Add to Cart
                </button>
              </a>
            </div>
          </div>

          <div className="relative flex aspect-square flex-col rounded bg-white bg-clip-border text-gray-700 shadow-md">
            <div className="h-90 relative mx-4 mt-4 overflow-hidden rounded-xl bg-white bg-clip-border text-gray-700 drop-shadow-xl">
              <img
                src="/img/giveawaysbot.jpg"
                alt="card-image"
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
              <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-blue-gray-900 block w-full select-none rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-none shadow-gray-900/10 transition-all hover:scale-105 hover:bg-gradient-to-bl hover:shadow-none hover:shadow-gray-900/20 focus:scale-105 focus:opacity-[0.85] focus:shadow-none focus:outline-none focus:ring-4 focus:ring-cyan-300 active:scale-100 active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none dark:focus:ring-cyan-800"
                  type="button"
                >
                  Add to Cart
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20 py-20">
        <div className="my-15 w-full"></div>
        <h1 className="text-center text-2xl font-semibold capitalize text-white lg:text-3xl dark:text-white">
          Accepted Payment Method
        </h1>
        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
        </div>
      </div>
      <div className="col-span-auto">
        <div className="mx-auto mb-4 mt-2 grid h-full w-full grid-cols-2 flex-row items-center justify-center gap-4 sm:flex md:mx-auto md:flex md:grid-cols-3 lg:grid-cols-3">
          <div className="flex basis-1/4 items-center justify-center rounded-lg bg-blue-100 p-2 shadow-md transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-blue-100 md:basis-1/3">
            <Tippy
              content={`083 114 398 015`}
              animation="shift-away"
              arrow={false}
            >
              <a>
                <img width="100" src="/img/logo dana.png" />
              </a>
            </Tippy>
          </div>
          <div className="flex basis-1/4 items-center justify-center rounded-lg bg-blue-100 p-2 shadow-md transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-blue-100 md:basis-1/3">
            <Tippy
              content={`083 114 398 015`}
              animation="shift-away"
              arrow={false}
            >
              <a>
                <img width="100" src="/img/logo gopay.png" />
              </a>
            </Tippy>
          </div>
          <div className="flex basis-1/4 items-center justify-center rounded-lg bg-blue-100 p-2 shadow-md transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-blue-100 md:basis-1/3">
            <Tippy
              content={`9000044146521 a/n Putu Merta Perdana`}
              animation="shift-away"
              arrow={false}
            >
              <a>
                <img width="100" src="/img/logomandi.png" />
              </a>
            </Tippy>
          </div>
          <div className="flex basis-1/4 items-center justify-center rounded-lg bg-blue-100 p-2 shadow-md transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-blue-100 md:basis-1/3">
            <Tippy content={`andrih1997`} animation="shift-away" arrow={false}>
              <a
                target="_blank"
                href="https://www.paypal.com/paypalme/andrih1997"
              >
                <img width="100" src="/img/paypal.png" />
              </a>
            </Tippy>
          </div>
          <div className="flex basis-1/4 items-center justify-center rounded-lg bg-blue-100 p-2 shadow-md transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-blue-100 md:basis-1/3">
            <Tippy content={`08886934142`} animation="shift-away" arrow={false}>
              <a>
                <img width="100" src="/img/logo ovo.png" />
              </a>
            </Tippy>
          </div>
          <div className="flex basis-1/4 items-center justify-center rounded-lg bg-blue-100 p-2 shadow-md transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-blue-100 md:basis-1/3">
            <Tippy
              content={`8550418127 a/n Indri Cahyani`}
              animation="shift-away"
              arrow={false}
            >
              <a>
                <img width="100" src="/img/bca.png" />
              </a>
            </Tippy>
          </div>
        </div>
      </div>
      <div className="py-20" />
    </>
  );
}
