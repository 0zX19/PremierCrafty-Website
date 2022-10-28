import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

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
                    <i className="fa-solid fa-cart-shopping text-amber-400 mr-2" />
                    Product
                </h1>
      </div>
      <div className="py-20">
    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
                  <div className="flex flex-col justify-center text-white rounded">
                  <div className="mr-2"></div>
                        <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                            <div>
                            <img alt="discordbot" src="/img/discordbot.png" width="1024" className="rounded-lg" height="512" />
                                <h1 className="text-white text-xl font-semibold mt-5 text-sky-300/100">Discord bot</h1>        
                                <div className="flex items-center mt-1">
                                    <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                                    We serve custom discord bot with features choosen by customers.
                                    </p>
                                </div>     
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center text-white rounded">
                        <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                            <div>
                            <img alt="sourcecode" src="/img/sourcecode.png" width="1024" className="rounded-lg" height="512" />
                                <h1 className="text-white text-xl font-semibold mt-5 text-sky-300/100">Source code</h1>        
                                <div className="flex items-center mt-1">
                                    <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                                    We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.
                                    </p>
                                </div>     
                            </div>
                        </div>
                    </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">

        <div className="flex flex-col justify-center text-white rounded">
        <div className="mr-2"></div>
            <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                <div>
                <img alt="templatecode" src="/img/templatecode.png" width="1024" className="rounded-lg" height="512" />
                    <h1 className="text-white text-xl font-semibold mt-5 text-sky-300/100">Template code</h1>        
                    <div className="flex items-center mt-1">
                        <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                        Template code mean ready to use to your discord bot, you can check from our official and particular bots.
                        </p>
                    </div>     
                </div>
            </div>
        </div>
        <div className="flex flex-col justify-center text-white rounded">
            <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                <div>
                <img alt="serverbuilder" src="/img/serverbuilder.png" width="1024" className="rounded-lg" height="512" />
                    <h1 className="text-white text-xl font-semibold mt-5 text-sky-300/100">Server builder</h1>        
                    <div className="flex items-center mt-1">
                        <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                        You want to build a discord server but dont know how to setup? We can help you with experienced staff.
                        </p>
                    </div>     
                </div>
            </div>
        </div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
<div className="flex flex-col justify-center text-white rounded">
  <div className="mr-2"></div>
      <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
          <div>
          <img alt="premiumapp" src="/img/premiumapp.png" width="1024" className="rounded-lg" height="512" />
              <h1 className="text-white text-xl font-semibold mt-5 text-sky-300/100">Premium app</h1>        
              <div className="flex items-center mt-1">
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                  You're watching a video or listening to a song through the media application but bothered by the number of ads? we can provide a variety of premium applications to free you from the many ads.
                  </p>
              </div>     
          </div>
      </div>
  </div>
  <div className="flex flex-col justify-center text-white rounded">
      <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
          <div>
          <img alt="graphicdesign" src="/img/graphicdesgin.png" width="1024" className="rounded-lg" height="512" />
              <h1 className="text-white text-xl font-semibold mt-5 text-sky-300/100">Graphic design</h1>        
              <div className="flex items-center mt-1">
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                  If you need some graphic design for your discord server or any productions, we serve any design you need.
                  </p>
              </div>     
          </div>
      </div>
  </div>
</div>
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
