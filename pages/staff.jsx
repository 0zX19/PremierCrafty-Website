import React from "react";
import Image from "next/image";
import Link from "next/link";
import Tippy from "@tippyjs/react";
import { BsDiscord } from "react-icons/bs";

export default function Staff() {
  return (
    <>
      <div className="mt-5 py-20"></div>
      <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
        Staff & Teams
        Staff & Teams
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>
      <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-gray-500 animate-normal animate-once animate-ease-in dark:text-gray-300">
        These are our staff and developers who work hard in their respective
        fields
      <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
        These are our staff and developers who work hard in their respective
        fields
      </p>
      <div className="py-20"></div>
      <section className="rounded-t-lg">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-xl">
            <h3 className="text-3xl font-semibold text-white sm:text-3xl">
              Our Executive Developer
            </h3>
            <div className="mx-auto mt-2">
              <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
              <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
              <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover ring-4 ring-blue-500"
                src="/img/merta.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                ! ☠ | mer.
              </h1>

              <p className="mt-2 capitalize text-yellow-300">IT Support</p>
              <p className="mt-2 capitalize text-yellow-300">IT Support</p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/294048373969911819"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://instagram.com/mertaperdana_"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
              </div>
            </div>

            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-blue-500 drop-shadow-md"
                src="/img/lintang.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                1intan99
              </h1>

              <p className="mt-2 capitalize text-yellow-300">
                Back-End Developer
              </p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/242969117479403520"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/ameliakiara"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/github.png" className={`h-6 w-6 text-white`} />
                </a>
              </div>
            </div>

            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-blue-500 drop-shadow-md"
                src="/img/andri.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                Λndri Hermawan
              </h1>

              <p className="mt-2 capitalize text-yellow-300">
                Front-End Developer
              </p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/795708124442918913"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/0zX19"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/github.png" className={`h-6 w-6 text-white`} />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://instagram.com/andrih_19/"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://twitter.com/0zX19_19"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/twitter putih.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
              </div>
            </div>

            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-blue-500 drop-shadow-md"
                src="/img/key.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                ninjaswf
              </h1>

              <p className="mt-2 capitalize text-yellow-300">
                Back-End Developer
              </p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/332879996383264768"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/Keyyskuy"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/github.png" className={`h-6 w-6 text-white`} />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://www.instagram.com/spookyyend/"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="mailto:2021.shoob@gmail.com"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/gmail.png" className={`h-6 w-6 text-white`} />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://www.youtube.com/@SpookyyEnd"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/youtube.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
              </div>
            </div>
            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-blue-500 drop-shadow-md"
                src="/img/el.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                ElZestia
              </h1>

              <p className="mt-2 capitalize text-yellow-300">
                Back-End Developer
              </p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/ElZestia"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/github.png" className={`h-6 w-6 text-white`} />
                </a>
              </div>
            </div>

            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-blue-500 drop-shadow-md"
                src="/img/bukanpausorca.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                bukanpausorca
              </h1>

              <p className="mt-2 capitalize text-yellow-300">
                Back-End Developer
              </p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href=" https://twitter.com/ibalkocak_"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/twitter putih.png"
                    className={`h-6 w-6 bg-no-repeat text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/MomoPi-Dark"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/github.png" className={`h-6 w-6 text-white`} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="rounded-b-lg">
        <div className="container mx-auto px-6 py-10">
          <div className="max-w-xl">
            <h3 className="text-3xl font-semibold text-white sm:text-4xl">
              Our Executive Staff
            </h3>
            <div className="mx-auto mt-2">
              <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
              <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
              <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-1 xl:mt-16 xl:grid-cols-2">
            {/* Almera */}
            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-blue-500 drop-shadow-md"
                src="/img/almera.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                Almera
              </h1>

              <p className="mt-2 capitalize text-yellow-300">Designer</p>
              <p className="mt-2 capitalize text-yellow-300">Designer</p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="mailto:chaca.roissa@gmail.com"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/gmail.png" className={`h-6 w-6 text-white`} />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/955101736245264425"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href=" https://www.instagram.com/cha.reine"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href=" https://www.tiktok.com/@_lovelyal"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/tiktok.png" className={`h-6 w-6 text-white`} />
                </a>
              </div>
            </div>
            {/* Claraaa */}
            <div className="group flex cursor-pointer flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl">
            <div className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl">
              <img
                className="h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-blue-500 drop-shadow-md"
                src="/img/clara.jpg"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
                Claraaa
              </h1>

              <p className="mt-2 capitalize text-yellow-300">Marketing</p>
              <p className="mt-2 capitalize text-yellow-300">Marketing</p>

              <div className="mx-auto mt-3 flex justify-center">
                <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
                <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
                <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
              </div>

              <div className="mt-3 flex gap-4">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="mailto:claracathrine09@gmail.com"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img src="/img/gmail.png" className={`h-6 w-6 text-white`} />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/750393138249465937"
                  className="text-gray-400 shadow-lg hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white`}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="py-10"></div>
    </>
  );
}
