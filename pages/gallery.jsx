import React, { useState } from "react";
import FsLightbox from "fslightbox-react";

export default function gallery() {
  const [toggler, setToggler] = useState(false);

  return (
    <>
      <div className="py-10"></div>
      <h1 className="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">
        Gallery
      </h1>

      <div className="flex justify-center mx-auto mt-6">
        <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
        <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
        <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
      </div>
      <a
        target="_blank"
        rel="norefferer"
        href="https://discord.com/users/955101736245264425"
      >
        <p className="font-semibold max-w-2xl mx-auto mt-6 text-center text-gray-500 dark:text-gray-300 animate-flip-up animate-once animate-ease-in animate-normal">
          This is a work created by{" "}
          <span className="text-indigo-600">Almera</span>
        </p>
      </a>
      <div className="py-20" />
      <button onClick={() => setToggler(!toggler)}>
        <div className="relative h-full flex-col grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-1">
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/takberjudul.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/The Pier.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/2.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/koper.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/waifumoe.jpeg" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/mystic_bubbletea.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/kaijufrenz.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/cookie.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
            <img src="/img/Coffee and cookie.png" width="445" height="400" />
          </div>
          <div className="aspect-square max-w-lg rounded lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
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
