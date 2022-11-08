import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';

export default function Index() {
	
  return (
    <>
      <div className="py-20 mb-30 max-w-3xl mx-auto">
        <div className="flex w-full justify-center">
      <img width="500" height="100" src="/img/cathy.png" />
      </div>
        <p className="animateHeader text-4xl font-extrabold text-center text-white">
        Hi, Welcome to Premier Crafty
        </p>
        <p className="animateHeader text-white font-semibold text-sky-300/100 text-opacity-50 text-center mt-5 uppercase">
        Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity
	  </p>
        <div className="animateHeader mt-10 flex flex-wrap items-center justify-center gap-x-4">
  
            <Link href={"https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot"}>
              <a
                className={
                  "flex items-center px-6 justify-center gap-x-2 shadow-lg shadow-amber-600/20 rounded-xl py-4 font-medium bg-gradient-to-bl from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white" 
                }
              >
        <i className={`fas fa-robot`}/> Invite bot
              </a>
            </Link>
            <Link href={"https://discord.gg/crafty"}>
              <a
                className={
                  "flex items-center px-6 justify-center gap-x-2 shadow-lg shadow-amber-600/20 rounded-xl py-4 font-medium bg-gradient-to-bl from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white" 
                }
              >
        <i className="fa fa-share-alt" /> Support Server
              </a>
            </Link>
  <div className="py-10"></div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-0 lg:gap-x-12 py-24">
          <div className="col-span-4">
            <p className="text-white text-4xl font-bold" dangerouslySetInnerHTML={{ __html:"Cathy" }} />
            <p className="text-white text-md font-medium text-gray-500/75" dangerouslySetInnerHTML={{ __html: "How about creating the best environment to relax yourself with your own emotions?" }}/>
            <a href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fas fa-robot mr-2" /> Invite Cathy
            </a>
            <a href="https://discord.gg/v7C7EhPa3P" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Join Our Server
            </a>
          </div>
          <div className="col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-indigo-500 hover:underline text-center">
                  <i className={`fa-solid fa-calendar-days text-2xl text-amber-500`} /> Absences</h2>
                  <p className="text-gray-500 line-clamp-4 text-white">This features will help you to counting your server staff activity, complettly advance.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-indigo-500 hover:underline text-center">
                  <i className={`fa-solid fa-stopwatch text-2xl text-amber-500`}/> Message counter</h2>
                  <p className="text-gray-500 line-clamp-4 text-white">This feature will help you to track chat activity in specified channel. Mostly used for server events.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-indigo-500 hover:underline text-center">
                  <i className={`text-2xl text-amber-500 fa-solid fa-radio`} /> Radio</h2>
                  <p className="text-gray-500 line-clamp-4 text-white">Who loves to listening Indonesian Radio? We have 11 different Indonesian Radio Stations with clearly sound.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-indigo-500 hover:underline text-center">
                  <i className={`fa-solid fa-gamepad text-2xl text-amber-500`} /> Mini Games</h2>
                  <p className="text-gray-500 line-clamp-4 text-white">Just a little Indonesian mini games like roll, truth or dare and SOS</p>
                </div>
              </div>
          </div>
      </div>

        {/* <div>
            <div className="flex flex-row w-full h-auto lg:h-56 my-14 lg:my-40 bg-gradient-to-br lg:px-30 from-neutral-900/90 flex items-center justify-start to-neutral-900/50 rounded-lg p-1 shadow-md">
                <img src="/img/help.png"  width="340" height="100" className="hidden bg-no-repeat bg-center rounded-xl mb-5 shadow-xl shadow-black mx-auto lg:block rounded-xl shadow-xl shadow-black bg-contain" />
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <img src="/img/help.png" width="340" height="100" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto" />
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-indigo-500 hover:underline text-center">Cathy</h2>
                    <p className="mt-2 text-left text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
            </div> */}

            <div className="flex flex-row w-full h-auto lg:h-56 my-14 lg:my-40 bg-gradient-to-br lg:px-30 from-neutral-900/90 flex items-center justify-start to-neutral-900/50 rounded-lg p-1 shadow-md">
              <>
                <div className="lg:mx-4 lg:p-8 py-4 lg:py-16 flex items-center justify-center flex-col text-center w-full lg:w-auto lg:text-left lg:flex-none">
                  <img src="/img/help.png"  width="256" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black" />
                  <h2 className="mt-1 leading-tight text-2xl font-semibold text-indigo-500 hover:underline text-center">Cathy</h2>
                  <p className="mt-2 text-left text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity</p>
                </div>
                <img src="/img/help.png" className="hidden lg:block rounded-xl perspective-right shadow-xl shadow-black" />
              </>
      
        </div>
      </>
  )
}
