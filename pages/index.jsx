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
        <p className="animateHeader text-white text-opacity-50 text-center mt-5">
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
            <Link href={"https://discord.gg/v7C7EhPa3P"}>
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
                  <p className="text-xl font-semibold mt-5 text-sky-300/100"><i className={`fa-solid fa-calendar-days text-2xl text-amber-500`} /> Absences</p>
                  <p className="text-gray-500 line-clamp-4 text-white">This features will help you to counting your server staff activity, complettly advance.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <p className="text-xl font-semibold mt-5 text-sky-300/100"><i className={`fa-solid fa-stopwatch text-2xl text-amber-500`} /> Message counter</p>
                  <p className="text-gray-500 line-clamp-4 text-white">This feature will help you to track chat activity in specified channel. Mostly used for server events.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <p className="text-xl font-semibold mt-5 text-sky-300/100"><i className={`text-2xl text-amber-500 fa-solid fa-radio`} /> Radio</p>
                  <p className="text-gray-500 line-clamp-4 text-white">Who loves to listening Indonesian Radio? We have 11 different Indonesian Radio Stations with clearly sound.</p>
                </div>
              </div>
              <div>
                <div className="text-white-300/50">
                  <p className="text-xl font-semibold mt-5 text-sky-300/100"><i className={`fa-solid fa-gamepad text-2xl text-amber-500`} /> Mini Games</p>
                  <p className="text-gray-500 line-clamp-4 text-white">Just a little Indonesian mini games like roll, truth or dare and SOS</p>
                </div>
              </div>
          </div>
      </div>



      <div id="default-carousel" class="relative" data-carousel="static">
    <div class="relative h-56 overflow-hidden rounded-lg md:h-96">
      {/* Item 1 */}
        <div class="duration-700 ease-in-out absolute inset-0 transition-all transform translate-x-0 z-20" data-carousel-item="">
            <span class="absolute text-2xl font-semibold text-white -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 sm:text-3xl dark:text-gray-800">First Slide</span>
            <img src="/img/help.png" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
        {/* Item 2 */}
        <div class="duration-700 ease-in-out absolute inset-0 transition-all transform translate-x-full z-10" data-carousel-item="">
            <img src="/img/absensi.png" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
        {/* Item 3 */}
        <div class="duration-700 ease-in-out absolute inset-0 transition-all transform -translate-x-full z-10" data-carousel-item="">
            <img src="/img/radio.png" class="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
    </div>
    {/* Slider indicators */}
    <div class="absolute z-30 flex space-x-3 -translate-x-1/2 bottom-5 left-1/2">
        <button type="button" class="w-3 h-3 rounded-full bg-white dark:bg-gray-800" aria-current="true" aria-label="Slide 1" data-carousel-slide-to="0"></button>
        <button type="button" class="w-3 h-3 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800" aria-current="false" aria-label="Slide 2" data-carousel-slide-to="1"></button>
        <button type="button" class="w-3 h-3 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800" aria-current="false" aria-label="Slide 3" data-carousel-slide-to="2"></button>
    </div>
    {/* Slider controls */}
    <button type="button" class="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-prev="">
        <span class="inline-flex items-center justify-center w-8 h-8 rounded-full sm:w-10 sm:h-10 bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg aria-hidden="true" class="w-5 h-5 text-white sm:w-6 sm:h-6 dark:text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
            <span class="sr-only">Previous</span>
        </span>
    </button>
    <button type="button" class="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-next="">
        <span class="inline-flex items-center justify-center w-8 h-8 rounded-full sm:w-10 sm:h-10 bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg aria-hidden="true" class="w-5 h-5 text-white sm:w-6 sm:h-6 dark:text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            <span class="sr-only">Next</span>
        </span>
    </button>
</div>





        <div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
            <img src="/img/help.png"  width="356" className="hidden bg-no-repeat bg-center rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto lg:block rounded-xl shadow-xl shadow-black" />
                <div class="md:flex">
                    <div class="md:shrink-0">
                    </div>
                    <img src="/img/help.png"  width="356" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto" />
                    <div class="p-8">
                    <a class="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Cathy</a>
                    <p class="mt-2 text-left text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
            </div>
      </>
  )
}
