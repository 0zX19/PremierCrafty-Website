import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
      <div className="py-20 mb-30 max-w-3xl mx-auto">
        <div className="flex w-full justify-center">
      <img className="shadow-xl shadow-black rounded-lg" width="500" height="100" src="/img/banner2.jpg" />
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
      <div className="py-20">
        <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
            <i className="text-amber-400 mr-2 fa-solid fa-cart-shopping"/> Product
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
                {/* Discord bot */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="discordbot" src="/img/discordbot.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Discord bot</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>We serve custom discord bot with features choosen by customers.</p>
                </a>
                 {/* akhir Discord bot */}
                
                {/* Source code */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="sourcecode" src="/img/sourcecode.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Source code</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.</p>
                </a>
                {/* akhir Source code */}

                {/* Template code */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="templatecode" src="/img/templatecode.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Template code</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Template code mean ready to use to your discord bot, you can check from our official and particular bots.</p>
                </a>
                {/* Akhir Template code */}
            </div>
        </div>
        <div className="py-4 justify-items-center items-center w-full h-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
                {/* Server Builder */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="serverbuilder" src="/img/serverbuilder.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Server Builder</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>You want to build a discord server but dont know how to setup? We can help you with experienced staff.</p>
                </a>
                 {/* akhir Server Builder */}

                {/* Premium app */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="premiumapp" src="/img/premiumapp.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Premium App</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>You're watching a video or listening to a song through the media application but bothered by the number of ads? we can provide a variety of premium applications to free you from the many ads.</p>
                </a>
                 {/* akhir Premium app */}

                {/* Graphic Design*/}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="graphicdesign" src="/img/graphicdesgin.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Graphic Design</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>If you need some graphic design for your discord server or any productions, we serve any design you need.</p>
                </a>
                 {/* akhir Graphic Design*/}
            </div>
    </div>
<div>
           <div className="w-full my-10 mx-auto">
                <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                  <i className="text-amber-400 mr-2 fa-solid fa-scroll"/> About
              </h1>
           </div> 

           <div className="py-4 w-full my-10 mx-auto">
           <a class="max-w-md mx-auto animateHeader text-white font-semibold font-mono text-sky-300/100 text-opacity-50 text-center mt-5">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</a>
          </div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="md:shrink-0">
                    </div>
                    <div class="p-8">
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
            </div>
    </>
  )
  }
