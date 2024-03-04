"use client";

import Image from "next/image";
import Link from "next/link";
import { BsDiscord } from "react-icons/bs";

export default function Product() {
  return (
    <>
      <div className="mt-5 py-20"></div>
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
      <div className="py-20"></div>
      <div className="mx-auto mt-8 max-w-3xl">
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
      </div>
      <div className="mt-5 grid h-auto w-full grid-cols-1 place-content-center items-center justify-evenly justify-items-center gap-10 rounded-lg duration-300 ease-out sm:grid-cols-2 md:grid-cols-2 lg:mt-0 lg:grid-cols-2 lg:items-start xl:grid-cols-2">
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
            <Link href="https://discord.gg/GYNcxGSQ4B">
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
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
            </Link>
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
            <Link href="https://discord.gg/GYNcxGSQ4B">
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
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
            </Link>
          </div>
        </div>
        {/* Akhir Private Bot */}
      </div>
    </>
  );
}
