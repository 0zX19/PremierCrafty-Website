import Image from "next/image";
import React from "react";

export default function AboutCrafty() {
  return (
    <div className="mb-[20rem] mt-[10rem]">
      <div className="py-10" />
      <div className="grid grid-cols-1 gap-y-12 py-24 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
        <div className="col-span-4">
          <div className="flex w-full justify-center">
            <Image
              height="500"
              width="500"
              src="/img/crafty.webp"
              alt="crafty-img"
            />
          </div>
          <p className="text-center text-3xl text-white">Premier Crafty</p>
          <p className="text-md text-center font-medium text-slate-500">
            Craft Your Creativity
          </p>
          <h1 className="animateHeader py-7 text-center text-xl font-extrabold text-white">
            Welcome to Premier Crafty, a place that provides server building
            services, discord bots, design, which of course can make your server
            look more attractive
          </h1>
        </div>
        <div
          style={{ zIndex: "-1" }}
          className="undrag pointer-events-none absolute -left-[10vw] top-[8vw] hidden h-[35vw] flex-shrink-0 rotate-[1deg] opacity-10 grayscale xl:block"
        >
          <Image
            alt=""
            width="600"
            height="600"
            src="/img/crafty.webp"
            className="rounded-full"
          />
        </div>
        <div
          style={{ zIndex: "-1" }}
          className="undrag -rotate-9 pointer-events-none absolute -right-[15vw] top-[22vw] hidden h-[90vw] opacity-10 grayscale xl:block"
        >
          <Image
            alt=""
            width="600"
            height="600"
            src="/img/crafty.webp"
            className="rounded-full"
          />
        </div>
        <div className="col-span-8 grid grid-cols-1 gap-6 text-right lg:grid-cols-1">
          <div>
            <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-md md:max-w-2xl">
              <div className="md:flex">
                <div className="p-8">
                  <h1 className="animateHeader mt-3 list-inside text-xl font-semibold text-gray-600 dark:text-gray-400">
                    Premier Crafty is a Market Server for your discord server
                    and user needs, we also provide other services such as Top
                    Up Diamond Mobile Legend and Premium App, please check the
                    Product Category to see some of the services we provide.
                    Some of the provisions that we apply include:
                  </h1>
                  <hr className="my-6 animate-pulse border-4 border-blue-500/100 hover:border-slate-400 sm:mx-auto lg:my-8" />
                  <p className="mt-5 list-inside text-left font-semibold text-white">
                    1. Shop Open Order from 9.00 AM - 22.00 PM
                    <div className="py-2"></div>
                    2. If the customer opens the ticket above our open order
                    hours, it will be responded or worked on the next day
                    <div className="py-2"></div>
                    3. Especially for discord・bot we do not accept projects
                    that harm other parties such as spamming, scamming, raids
                    etc.
                    <div className="py-2"></div>
                    4. Please Open Ticket if you want to ask for more details or
                    are ready to make an order transaction
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="py-10"></div>
    </div>
  );
}
