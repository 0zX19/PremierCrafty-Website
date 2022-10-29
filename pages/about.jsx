import React from "react";
import Image from "next/image";
import Link from "next/link";

const topCompaniesItems = [
  {
    companyName: "Discord bot",
    category: "We serve custom discord bot with features choosen by customers.",
    image: "/img/discordbot.png",
    logo: "/img/crafty.png",
  },
  {
    companyName: "Source code",
    category: "We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.",
    image: "/img/sourcecode.png",
    logo: "/img/crafty.png",
  },
    {
    companyName: "Source code",
    category: "We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.",
    image: "/img/sourcecode.png",
    logo: "/img/crafty.png",
  }
];

export default function About() {
  return (
    <>
      <div className="py-20 mb-30 max-w-3xl mx-auto">
        <div className="flex w-full justify-center">
      <img className="hidden lg:block rounded-xl shadow-xl shadow-black" width="509" height="90" src="/img/banner2.jpg" />
      </div>
        <p className="animateHeader text-white font-semibold font-mono text-sky-300/100 text-opacity-50 text-center mt-5 uppercase" height="20">
        Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc.
	  </p>
        <div className="animateHeader mt-10 flex flex-wrap items-center justify-center gap-x-4">
            <Link href={"https://discord.gg/v7C7EhPa3P"}>
              <a
                className={
                  "flex items-center px-6 justify-center gap-x-2 shadow-lg shadow-amber-600/20 rounded-xl py-4 font-medium bg-gradient-to-bl from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white" 
                }
              >
        <i className="fa fa-share-alt" /> Join our Server
              </a>
            </Link>
  <div className="py-10"></div>
  <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
        <Image width="600" height="600" src="/img/crafty.png"  />
        </div>
  <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image  width="600" height="600" src="/img/crafty.png"  />
        </div>
        </div>
      </div>
      <div className="w-full my-10">
                <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                    <i className="fa-solid fa-cart-shopping text-amber-400 mr-2"/> Product
                </h1>
        </div> 

      <div
        id="top-companies__items"
        className="ggrid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly"
      >
        {topCompaniesItems.map((item, i) => (
          <Link href="/#" key={i}>
            <a className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-150 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-700">
              <div className="relative block overflow-hidden pt-[100%]">
                <Image
                  src={item.image}
                  alt={item.companyName}
                  layout="fill"
                  objectFit="cover"
                  className="transition-all duration-200 group-hover:scale-[104%]"
                />
              </div>

              <div className="relative flex flex-col border-t p-4 dark:border-slate-600 max-w-md mx-auto ">
                <span className="absolute right-4 -top-[65px] block h-[80px] w-[80px] overflow-hidden rounded-lg border shadow-sm dark:border-slate-600">
                  <div className="relative block overflow-hidden  bg-slate-200 pt-[100%]">
                    <Image
                      src={item.logo}
                      alt={item.companyName}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                </span>

                <h5 className="block truncate text-xl font-semibold capitalize text-sky-300/100">
                  {item.companyName}
                </h5>
                <span className="block truncate text-slate-500 dark:text-slate-400 overflow-small" style={{ "overflow": 'auto' }}>
                  {item.category}
                </span>
              </div>
            </a>
          </Link>
        ))}
      </div>

<div>
           <div className="w-full my-10">
                <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                    <i className="fa-solid fa-scroll text-amber-400 mr-2"/> About
                </h1>
            </div> 
            <div class="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="md:shrink-0">
                    </div>
                    <div class="p-8">
                    <a class="block mt-1 text-lg leading-tight font-medium text-black hover:underline text-center">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</a>
                    <p class="mt-2 text-left list-inside text-slate-500">
                    1. Shop Open Order from 09.00 - 22.00 WIB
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
   {/* <div className="animateHeader text-white text-opacity-40 mt-5">
        <h1 className="text-white text-xl font-semibold mt-5 text-sky-300/100">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</h1>
        <div className="py-3"></div>
            <div className="animateHeader text-white text-opacity-40 mt-5">
                    <p><a className="text-md font-normal text-white/40 h-24 overflow-small" style={{ "overflow": 'auto' }}>
            1. Shop Open Order from 09.00 - 22.00 WIB
            <div className="py-2"></div>
            2. If the customer opens the ticket above our open order hours, it will be responded or worked on the next day
            <div className="py-2"></div>
            3. Especially for discord・bot we do not accept projects that harm other parties such as spamming, scamming, raids etc.
            <div className="py-2"></div>
            4. Please Open Ticket if you want to ask for more details or are ready to make an order transaction.</a></p>
                    <div className="py-3"></div>
                    </div>
        </div> */}
            </div>
    </>
  )
  }
