import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';

export default function Index() {
	
  return (
    <>
    <>
<div className="py-10"></div>
    <div className="py-20 mb-30 max-w-3xl mx-auto">
    <div className="flex w-full justify-center">
      <img width="500" src="/img/cathy.png" />
      </div>
      <p className="text-white text-3xl text-center">Premier Crafty</p>
            <p className="text-slate-500 text-md text-center font-medium">Craft Your Creativity</p>
            <h1 className="py-7 animateHeader text-xl font-extrabold text-center text-white">
            Welcome to Premier Crafty, a place that provides server building services, discord bots, design, which of course can make your server look more attractive
            </h1>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-0 lg:gap-x-12 py-24">
      {/* <div className="">
          <div className="flex w-full justify-center">
              <img width="400" src="/img/crafty.png" />
          </div>
            <p className="text-white text-3xl text-center">Premier Crafty</p>
            <p className="text-slate-500 text-md text-center font-medium">Craft Your Creativity</p>
            <h1 className="py-7 animateHeader text-xl font-extrabold text-center text-white">
            Welcome to Premier Crafty, a place that provides server building services, discord bots, design, which of course can make your server look more attractive
            </h1>
          </div> */}
          <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[22vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
          <div className="col-span-4 grid grid-cols-1 lg:grid-cols-1 gap-6 text-right">
          <div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="p-8">
                    <h1 class="animateHeader text-gray-600 dark:text-gray-400 text-xl font-semibold mt-3 text-center">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</h1>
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
          </div>
      </div>
      <div className="grid place-items-center w-full">
        <div className="max-w-6xl px-4 py-12 content-center justify-center">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
            <div className="mt-5">
              <img src="/img/discordbot.png" className="  h-5/6 object-contain w-full rounded-lg" />
            </div>
            <div className="text-center py-24">
              <h2 className="text-2xl text-white text-center leading-10 font-bold">
              We server custom discord bot with features choosen by customers.
              </h2>
              <a href="https://discord.gg/SZAhEjH3b3" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Get Started
            </a>
            </div>
          </div>
           <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
            <div className="text-center py-24">
              <h2 className="text-2xl text-white text-center leading-10 font-bold">
              We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.
              </h2>
              <a href="https://discord.gg/SZAhEjH3b3" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Get Started
            </a>
            </div>
            <div className="mt-5">
              <img src="/img/sourcecode.png" className="  h-5/6 object-contain w-full rounded-lg" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
          <div className="mt-5">
              <img src="/img/templatecode.png" className="  h-5/6 object-contain w-full rounded-lg" />
            </div>
            <div className="text-center py-24">
              <h2 className="text-2xl text-white text-center leading-10 font-bold">
              Template code mean ready to use to your discord bot, you can check from our official and particular bots.
              </h2>
              <a href="https://discord.gg/SZAhEjH3b3" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Get Started
            </a>
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
            <div className="text-center py-24">
              <h2 className="text-2xl text-white text-center leading-10 font-bold">
              You want to build a discord server but dont know how to setup? We can help you with experienced staff.
              </h2>
              <a href="https://discord.gg/SZAhEjH3b3" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Get Started
            </a>
            </div>
            <div className="mt-5">
              <img src="/img/serverbuilder.png" className="  h-5/6 object-contain w-full rounded-lg" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
          <div className="mt-5">
              <img src="/img/premiumapp.png" className="  h-5/6 object-contain w-full rounded-lg" />
            </div>
            <div className="text-center py-24">
              <h2 className="text-2xl text-white text-center leading-10 font-bold">
              You're watching a video or listening to a song through the media application but bothered by the number of ads? we can provide a variety of premium applications to free you from the many ads.
              </h2>
              <a href="https://discord.gg/SZAhEjH3b3" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Get Started
            </a>
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
            <div className="text-center py-24">
              <h2 className="text-2xl text-white text-center leading-10 font-bold">
              If you need some graphic design for your discord server or any productions, we serve any design you need.
              </h2>
              <a href="https://discord.gg/SZAhEjH3b3" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Get Started
            </a>
            </div>
          <div className="mt-5">
              <img src="/img/graphicdesgin.png" className="  h-5/6 object-contain w-full rounded-lg" />
            </div>
          </div>
        </div>
      </div>
      <div className="py-10"></div>
    </>
      </>
  )
}
