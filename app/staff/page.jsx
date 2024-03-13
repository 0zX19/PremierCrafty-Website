import { Developers, StaffUsers, Owner } from "@/lib/list_ourteam";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Staff & Teams",
};

export default function Staff() {
  const Card = ({ items }) => {
    return (items || []).map(({ avatar, role, name, socialMedia }, i) => {
      const IfSMNot = !socialMedia || (socialMedia && !socialMedia.length);

      return (
        <div
          key={i}
          className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl"
        >
          <Image
            height={1000}
            width={1000}
            className="h-40 w-40 rounded-full object-cover ring-4 ring-blue-500"
            src={avatar}
            alt={name + "_avatar"}
          />
          <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
            {name}
          </h1>
          <p className="mt-2 capitalize text-yellow-300">{role}</p>
          <div
            className="mx-auto mt-3 flex justify-center"
            aria-disabled={IfSMNot}
          >
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
          </div>
          <div className="mt-3 flex gap-4" aria-disabled={IfSMNot}>
            {!IfSMNot &&
              socialMedia.map(({ icon, url }, i) => {
                return (
                  <Link
                    key={i}
                    target="_blank"
                    rel="norefferer"
                    href={url}
                    className="text-gray-400 shadow-lg transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:text-gray-900 dark:hover:text-white"
                  >
                    <Image
                      width={500}
                      height={500}
                      alt={icon + "_icon"}
                      src={icon}
                      className={`h-6 w-6 text-white`}
                    />
                  </Link>
                );
              })}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="mb-[20rem] mt-[10rem]">
      <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
        Staff & Teams
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>

      <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
        These are our staff and developers who work hard in their respective
        fields
      </p>

      <div className="py-20 pt-20" />
      {/* OWNER SECTION */}
      <div className="container mx-auto px-6 py-10">
          <div className="max-w-xl">
            <h3 className="text-3xl font-semibold text-white sm:text-4xl">
              Owner
            </h3>
            <div className="mx-auto mt-2">
              <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
              <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
              <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:mt-16 xl:grid-cols-1">
            <Card items={Owner} />
          </div>
        </div>

      {/* DEVELOPER SECTION */}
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
            <Card items={Developers} />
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
              <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
              <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
              <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <Card items={StaffUsers} />
          </div>
        </div>
      </section>
    </div>
  );
}
