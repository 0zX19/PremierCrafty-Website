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
        <p className="animateHeader text-white/90 font-extrabold text-center mt-5 uppercase" height="20">
        Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc.
	  </p>
        <div className="animateHeader flex flex-wrap items-center justify-center gap-x-4 py-4 mt-8 max-w-3xl mx-auto">
            <Link href={"https://discord.gg/v7C7EhPa3P"}>
              <a
                className={
                  "flex items-center px-6 justify-center gap-x-2 shadow-lg shadow-amber-600/20 rounded-xl py-4 font-medium bg-gradient-to-bl from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white" 
                }
              >
        <i className="fa fa-share-alt mr-2 fa-solid" /> Join our Server
              </a>
            </Link>
  <div className="py-10"></div>
        </div>
      </div>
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
      <div className="py-20">
        <h1 className="py-4 animateHeader text-4xl font-extrabold text-center text-white">
            <i className="text-amber-400 mr-2 fa-solid fa-cart-shopping"/> Our Product
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg w-full h-auto justify-evenly">
                {/* Discord bot */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="discordbot" src="/img/discordbot.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Discord bot</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>We serve custom discord bot with features choosen by customers.</p>
                </a>
                 {/* akhir Discord bot */}
                
                {/* Source code */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="sourcecode" src="/img/sourcecode.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Source code</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.</p>
                </a>
                {/* akhir Source code */}

                {/* Template code */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="templatecode" src="/img/templatecode.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Template code</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Template code mean ready to use to your discord bot, you can check from our official and particular bots.</p>
                </a>
                {/* Akhir Template code */}
            </div>
        </div>
        <div className="py-4 justify-items-center items-center w-full h-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg h-auto justify-evenly">
                {/* Server Builder */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="serverbuilder" src="/img/serverbuilder.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Server Builder</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>You want to build a discord server but dont know how to setup? We can help you with experienced staff.</p>
                </a>
                 {/* akhir Server Builder */}

                {/* Apps Premium */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="premiumapp" src="/img/premiumapp.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Apps Premium</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>You're watching a video or listening to a song through the media application but bothered by the number of ads? we can provide a variety of premium applications to free you from the many ads.</p>
                </a>
                 {/* akhir Apps Premium */}

                {/* Graphic Design*/}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="graphicdesign" src="/img/graphicdesgin.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Graphic Design</p>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>If you need some graphic design for your discord server or any productions, we serve any design you need.</p>
                </a>
                 {/* akhir Graphic Design*/}
            </div>
    </div>
    </>
  )
  }
