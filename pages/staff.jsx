import Head from "next/head";
import Image from "next/image";
import swr from "../lib/swr";
import Tippy from "@tippyjs/react";

export default function Staff() {
  return (
    <>
      <div className="py-10"></div>
      <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
        Staff & Teams
      </h1>
      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>
      <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-white animate-normal animate-once animate-ease-in dark:text-gray-300">
        These are our staff and developers who work hard in their respective
        fields
      </p>
      <div className="py-20" />
      <section className="rounded-t-lg bg-gray-600 py-20 dark:bg-gray-600">
        <div className="container mx-auto px-6 py-10">
          <h1 className="text-center text-2xl font-semibold capitalize text-gray-700 lg:text-3xl dark:text-white">
            Our Executive Developer
          </h1>
          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/merta.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                ! ☠ | mer.
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                IT Support
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/294048373969911819"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/mertaperdana"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
              </div>
            </div>

            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/lintang.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                1intan99
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                Back-End Developer
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/242969117479403520"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/ameliakiara"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/github@512px.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
              </div>
            </div>

            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/andri.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                Λndri Hermawan
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                Front-End Developer
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/795708124442918913"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/0zX19"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/github@512px.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://instagram.com/andrih_19/"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
              </div>
            </div>

            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/key.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                ninjaswf
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                Back-End Developer
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/332879996383264768"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/Keyyskuy"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/github@512px.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://www.instagram.com/spookyyend/"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="mailto:2021.shoob@gmail.com"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/gmail.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://www.youtube.com/@SpookyyEnd"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/youtube.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
              </div>
            </div>
            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/el.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                ElZestia
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                Back-End Developer
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/ElZestia"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/github@512px.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
              </div>
            </div>

            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/bukanpausorca.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                bukanpausorca
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                Back-End Developer
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href=" https://twitter.com/ibalkocak_"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/twitter item.png"
                    className={`h-6 w-6 bg-no-repeat text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://github.com/MomoPi-Dark"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/github@512px.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="rounded-b-lg bg-gray-600 py-20 dark:bg-gray-600">
        <div className="container mx-auto px-6 py-10">
          <h1 className="text-center text-2xl font-semibold capitalize text-gray-700 lg:text-3xl dark:text-white">
            Our Executive Staff
          </h1>
          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-4">
            {/* Almera */}
            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/almera.png"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                Almera
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                Designer
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="mailto:chaca.roissa@gmail.com"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/gmail.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/955101736245264425"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href=" https://www.instagram.com/cha.reine"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/instagram.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href=" https://www.tiktok.com/@_lovelyal"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/tiktok.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
              </div>
            </div>
            {/* Claraaa */}
            <div className="group flex transform cursor-pointer flex-col items-center rounded-xl border p-8 transition-colors duration-300 hover:border-transparent hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-gray-300"
                src="/img/clara.jpg"
                alt=""
              />

              <h1 className="mt-4 text-2xl font-semibold capitalize text-gray-700 group-hover:text-white dark:text-white">
                Claraaa
              </h1>

              <p className="mt-2 capitalize text-gray-500 group-hover:text-gray-300 dark:text-gray-300">
                Marketing
              </p>

              <div className="flex items-center justify-center space-x-3 p-3">
                <a
                  target="_blank"
                  rel="norefferer"
                  href="mailto:claracathrine09@gmail.com"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/gmail.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </a>
                <a
                  target="_blank"
                  rel="norefferer"
                  href="https://discord.com/users/750393138249465937"
                  className="text-gray-400 shadow-lg transition-all duration-300 ease-out hover:text-gray-900 dark:hover:text-white"
                >
                  <img
                    src="/img/discord.png"
                    className={`h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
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
