import FsLightbox from "fslightbox-react";
import React, { useState } from "react";
import Images from "../lib/list_galery";
import { useInView, animated } from "@react-spring/web";
import Image from "next/image";

export default function gallery() {
  const [toggler, setToggler] = useState(false);
  const [select, setSelect] = useState(0);

  const [ref, springs] = useInView(
    () => ({
      from: {
        opacity: 0,
        y: 100,
      },
      to: {
        opacity: 1,
        y: 0,
      },
      delay: 300,
    }),
    {
      rootMargin: "-40% 0%",
    },
  );

  return (
    <>
      <div className="mt-5 py-20"></div>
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
          This is a work created by
          <span className="text-indigo-600">Almera</span>
        </p>
      </a>
      <div className="mt-5 py-20"></div>
      <animated.div ref={ref} style={springs}>
        <button onClick={() => setToggler(!toggler)}>
          <div className="relative grid h-full grid-cols-2 flex-col gap-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5">
            {Images.map((image, index) => {
              return (
                <div
                  key={index}
                  className="mx-auto aspect-square w-full max-w-lg overflow-hidden rounded hover:scale-100 md:mx-auto lg:mx-auto"
                  onClick={() => setSelect(index + 1)}
                >
                  <Image
                    src={image}
                    width="445"
                    height="400"
                    alt={image + "-img"}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-5 py-20"></div>
        </button>
      </animated.div>
      <FsLightbox
        toggler={toggler}
        slide={select}
        sources={Images}
        onClose={() => setSelect(0)}
      />
    </>
  );
}
