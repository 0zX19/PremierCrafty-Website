"use client";

import Image from "next/image";
import Link from "next/link";
import Tippy from "@tippyjs/react";
import { BsDiscord } from "react-icons/bs";

export default function Product() {
  return (
    <div className="my-[10rem]">
      <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
        Our Products
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>
      <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
        We guarantee and protect the privacy and security of your data by using
        the latest and best technology.
      </p>

      <div className="my-11 w-full">
        <div className="w-full justify-center md:flex">
          <Image
            src="/img/hosting.png"
            alt="Hosting Image"
            width={500}
            height={500}
            className="rounded-lg"
          />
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

      <div className="mt-10 grid h-auto w-full grid-cols-1 place-content-center items-center justify-evenly justify-items-center gap-10 rounded-lg duration-300 ease-out sm:grid-cols-2 md:grid-cols-2 lg:mt-0 lg:grid-cols-2 lg:items-start xl:grid-cols-2">
        {/* Public Bot */}
        <div className="w-full max-w-lg overflow-hidden rounded bg-neutral-800/10 shadow-lg hover:bg-neutral-800/20">
          <div className="h-66 relative mx-4 mt-4 overflow-hidden rounded-xl drop-shadow-xl">
            <Image
              src="/img/cloudvps.png"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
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
              <br />⏰ <span className="text-lg font-semibold">Rp100.000</span>
              <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                /2 month
              </span>
            </p>
          </div>
          <div className="px-6 pb-2 pt-4">
            <div className="mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:focus:ring-cyan-800">
              <BsDiscord className="mr-3" />
              <Tippy content="Add to Cart" animation="fade" arrow={false}>
                <div>Add to Cart</div>
              </Tippy>
            </div>
          </div>
        </div>
        {/* Akhir Public Bot */}

        {/* Private Bot */}
        <div className="w-full max-w-lg overflow-hidden rounded bg-neutral-800/10 shadow-lg hover:bg-neutral-800/20">
          <div className="h-66 relative mx-4 mt-4 overflow-hidden rounded-xl drop-shadow-xl">
            <Image
              src="/img/cloudvps.png"
              alt="Card Image"
              width={500}
              height={500}
              className="h-full w-full object-cover"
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
          <div className="px-6 pb-2 pt-4">
            <div className="mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:focus:ring-cyan-800">
              <BsDiscord className="mr-3" />
              <Tippy content="Add to Cart" animation="fade" arrow={false}>
                <div>Add to Cart</div>
              </Tippy>
            </div>
          </div>
        </div>
        {/* Akhir Private Bot */}
      </div>
    </div>
  );
}
