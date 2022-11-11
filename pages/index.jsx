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
      <div className="py-4 mt-8 max-w-3xl mx-auto">
      <h2 className="animateHeader text-2xl text-center text-white">
        <i className={"text-amber-400 fa-solid fa-stars fa-2x"}/> Feature
        </h2>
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
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`fa-solid fa-calendar-days text-2xl text-amber-500`} /> Absences</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">This features will help you to counting your server staff activity, complettly advance.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`fa-solid fa-stopwatch text-2xl text-amber-500`}/> Message counter</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">This feature will help you to track chat activity in specified channel. Mostly used for server events.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`text-2xl text-amber-500 fa-solid fa-radio`} /> Radio</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">Who loves to listening Indonesian Radio? We have 11 different Indonesian Radio Stations with clearly sound.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`fa-solid fa-gamepad text-2xl text-amber-500`} /> Mini Games</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">Just a little Indonesian mini games like roll, truth or dare and SOS</p>
                </div>
              </div>
          </div>
      </div>
      <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8"/>
          <div className="col-span-1 grid grid-cols-1 lg:grid-cols-1 gap-x-8 gap-y-4">
            <div className="max-w-md mx-auto w-full bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
                <img src="/img/help.png"  width="1024" className="hidden bg-no-repeat bg-center mb-5 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" />
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <img src="/img/help.png" width="256" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto bg-center bg-contain" />
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-indigo-500 hover:underline text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
            </div>
            <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8"/>
            <div className="col-span-1 grid grid-cols-1 lg:grid-cols-1 gap-x-8 gap-y-4">
            <div className="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mr-4 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" width="330" height="500" allowtransparency="true" frameborder="1" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                    <div className="md:shrink-0">
                    </div>
                   <div className="p-8 lg:justify-start justify-center items-center lg:items-start">
                   <div className="flex flex-col lg:justify-start justify-center items-center lg:items-start mt-5 lg:mt-0 w-full">
                      <div className="flex items-center">
                          <p className="flex items-center text-white text-4xl font-semibold">
                            Members
                          </p>
                        <Tippy content={`Online`} animation="shift-away" arrow={false}>
                          <span className={`ml-2 text-online px-2 py-1 font-normal rounded-md text-sm`}>
                            <i className={`fa fa-circle text-online mr-2`} />Online
                          </span>
                        </Tippy> 
                      </div>
                      <div className="py-3"/>
                   <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 mr-4 shadow-xl shadow-black bg-center mx-auto bg-contain" width="330" height="500" allowtransparency="true" frameborder="1" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                    </div>
                    </div>
                </div>
            </div>
      </>
  )
}
