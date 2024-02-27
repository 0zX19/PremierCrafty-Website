import FsLightbox from "fslightbox-react";
import React, { useState } from "react";

export default function gallery() {
  const [toggler, setToggler] = useState(false);

  return (
    <>
      <div className="py-10"></div>
      <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
        Gallery
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>
      <a
        target="_blank"
        rel="norefferer"
        href="https://discord.com/users/955101736245264425"
      >
        <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-gray-500 animate-normal animate-once animate-ease-in dark:text-gray-300">
          This is a work created by{" "}
          <span className="text-indigo-600">Almera</span>
        </p>
      </a>
      <div className="py-20" />
      <button onClick={() => setToggler(!toggler)}>
        <div className="relative grid h-full grid-cols-2 flex-col gap-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5">
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/takberjudul.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/The Pier.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/2.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/koper.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/waifumoe.jpeg" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/mystic_bubbletea.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/kaijufrenz.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/cookie.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/Coffee and cookie.png" width="445" height="400" />
          </div>
          <div className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto">
            <img src="/img/coffee.png" width="445" height="400" />
          </div>
        </div>
      </button>
      <FsLightbox
        toggler={toggler}
        key={4}
        sources={[
          "/img/takberjudul.png",
          "/img/The Pier.png",
          "/img/2.png",
          "/img/koper.png",
          "/img/waifumoe.jpeg",
          "/img/mystic_bubbletea.png",
          "/img/kaijufrenz.png",
          "/img/cookie.png",
          "/img/Coffee and cookie.png",
          "/img/coffee.png",
        ]}
      />
    </>
  );
}
