"use client";

import Images from "@/lib/list_galery";
import FsLightbox from "fslightbox-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { animated, useInView } from "@react-spring/web";

export default function GalleryPage() {
  const [toggler, setToggler] = useState(false);
  const [select, setSelect] = useState(1);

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
    <div className="mb-[20rem] mt-[14rem]">
      <h1 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-5xl dark:text-white">
        Gallery
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
      </div>

      <Link
        target="_blank"
        rel="norefferer"
        href="https://discord.com/users/955101736245264425"
      >
        <h3 className="mx-auto mt-6 max-w-2xl animate-flip-up text-center text-2xl font-semibold text-gray-500 animate-normal animate-once animate-ease-in lg:text-4xl dark:text-gray-300">
          This is a work created by{" "}
          <span className="text-indigo-600">Almeera</span>
        </h3>
      </Link>

      <div className="mt-5 py-20" />

      <animated.div ref={ref} style={springs}>
        <button onClick={() => setToggler((prev) => !prev)}>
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
                    width="1000"
                    height="1000"
                    alt={image + "_img"}
                  />
                </div>
              );
            })}
          </div>
        </button>
      </animated.div>

      <FsLightbox toggler={toggler} sources={Images} slide={select} />
    </div>
  );
}
