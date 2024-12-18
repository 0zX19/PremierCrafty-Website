"use client";

import Images from "@/lib/list/list_galery";
import FsLightbox from "fslightbox-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function GalleryPage() {
  const [toggler, setToggler] = useState(false);
  const [select, setSelect] = useState(1);

  return (
    <div className="px-5 py-20">
      <h1 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in dark:text-white lg:text-5xl">
        Gallery
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
      </div>

      <h3 className="mx-auto mt-6 max-w-2xl animate-flip-up text-center text-2xl font-semibold text-white animate-normal animate-once animate-ease-in lg:text-3xl">
        This is a work created by{" "}
        <span className="text-indigo-600">
          <Link
            target="_blank"
            rel="norefferer"
            href="https://discord.com/users/955101736245264425"
          >
            Almeera
          </Link>
        </span>
      </h3>

      <div className="mt-5 py-20" />

      <div className="animate-fade-up animate-once">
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
      </div>

      <FsLightbox
        toggler={toggler}
        sources={Images}
        slide={select}
      />
    </div>
  );
}
