import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function AboutCrafty() {
  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-0 lg:gap-x-12 py-24">
      <div className="col-span-4">
          <div className="flex w-full justify-center">
              <img width="500" src="/img/banner2.jpg" />
          </div>
            <h1 className="py-7 animateHeader text-xl font-extrabold text-center text-white">
              Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc.
            </h1>
          </div>
          <div className="col-span-8 grid grid-cols-1 lg:grid-cols-1 gap-6 text-right">
              <div>
              <p className="flex place-items-center w-auto justify-center text-white text-center ms-25 mt-7 sm:text-left lg:text-left text-opacity-50 font-extrabold text-2xl">
              <img src="/img/crafty.png" className="text-center sm:text-left lg:text-left h-9 lg:h-50 mr-2 sm:h-10 rounded-full"/>
                {"Powered by Premier Crafty"}
              </p>
              </div>
          </div>
      </div>
      <div className="py-10"></div>
      <div>
           <div className="py-4 mt-8 max-w-3xl mx-auto">
            <h1 className="animateHeader text-4xl font-extrabold text-center text-white">
              <i className={"text-amber-400 mr-2 fa-solid fa-scroll"}/> About
              </h1>
            </div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="p-8">
                    <h1 class="animateHeader text-gray-600 dark:text-gray-400 text-xl font-semibold mt-3 list-inside">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</h1>
                    <hr className="my-6 border-4 border-blue-500/100 hover:border-slate-400 animate-pulse sm:mx-auto lg:my-8"/>
                    <p class="mt-5 text-left list-inside text-white font-semibold">
                    1. Shop Open Order from 9.00 AM - 22.00 PM
                    <div className="py-2"></div>
                    2. If the customer opens the ticket above our open order hours, it will be responded or worked on the next day
                    <div className="py-2"></div>
                    3. Especially for discord・bot we do not accept projects that harm other parties such as spamming, scamming, raids etc.
                    <div className="py-2"></div>
                    4. Please Open Ticket if you want to ask for more details or are ready to make an order transaction
                    </p>
                    </div>
                </div>
                </div>
            </div>
    </>
  )
  }
