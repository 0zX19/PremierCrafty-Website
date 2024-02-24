import React from "react";
import Image from "next/image";

export default function AboutCrafty() {
  return (
    <>
      <div className="py-10"></div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-0 lg:gap-x-12 py-24">
        <div className="col-span-4">
          <div className="flex w-full justify-center">
            <img width="500" src="/img/crafty.png" />
          </div>
          <p className="text-white text-3xl text-center">Premier Crafty</p>
          <p className="text-slate-500 text-md text-center font-medium">
            Craft Your Creativity
          </p>
          <h1 className="py-7 animateHeader text-xl font-extrabold text-center text-white">
            Welcome to Premier Crafty, a place that provides server building
            services, discord bots, design, which of course can make your server
            look more attractive
          </h1>
        </div>
        <div
          style={{ zIndex: "-1" }}
          className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]"
        >
          <Image
            width="600"
            height="600"
            src="/img/crafty.png"
            className="rounded-full"
          />
        </div>
        <div
          style={{ zIndex: "-1" }}
          className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[22vw] h-[90vw] grayscale -rotate-9"
        >
          <Image
            width="600"
            height="600"
            src="/img/crafty.png"
            className="rounded-full"
          />
        </div>
        <div className="col-span-8 grid grid-cols-1 lg:grid-cols-1 gap-6 text-right">
          <div>
            <div className="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
              <div className="md:flex">
                <div className="p-8">
                  <h1 className="animateHeader text-gray-600 dark:text-gray-400 text-xl font-semibold mt-3 list-inside">
                    Premier Crafty is a Market Server for your discord server
                    and user needs, we also provide other services such as Top
                    Up Diamond Mobile Legend and Premium App, please check the
                    Product Category to see some of the services we provide.
                    Some of the provisions that we apply include:
                  </h1>
                  <hr className="my-6 border-4 border-blue-500/100 hover:border-slate-400 animate-pulse sm:mx-auto lg:my-8" />
                  <p className="mt-5 text-left list-inside text-white font-semibold">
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
    </>
  );
}
