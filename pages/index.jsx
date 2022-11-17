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
    <div className="bg-neutral-800/10 shadow-xl rounded-lg w-full h-auto mt-6" height="300">
                                <div className="relative">
                                    <div className="flex flex-col lg:flex-row justify-between w-full p-6 px-8 items-center h-full">
                                    <div className="flex flex-col lg:justify-start justify-center items-center lg:items-start mt-5 lg:mt-0 w-full">
                                        <div className="flex items-center">
                                        <p className="flex items-center text-white text-4xl font-semibold">
                                        Cathy
                                        </p>
                                        <Tippy content={`Online`} animation="shift-away" arrow={false}>
                                            <span className={`ml-2 text-online px-2 py-1 font-normal rounded-md text-sm`}>
                                                <i className={`fa fa-circle text-online mr-2`} />Online
                                            </span>
                                        </Tippy>
                                    
                                        </div>
                                        <p className="text-white/50 text-md mt-3">
                                        <a className="text-white">Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity</a>
                                        </p>
                                    </div>
                                    <div className={`order-first lg:order-last flex-shrink-0 relative w-[160px] h-[160px] rounded-full pulse-avatar-online `}>
                                        <img alt="cathy" src={`/img/cathy.png`} width="160" height="160" className={`bg-neutral-700 w-[160px] h-[160px] rounded-full`} />
                                        <div className={`bg-[#040404] rounded-full px-[4px] py-[1px] flex items-center absolute bottom-0 right-4`}>
                                        <Tippy content="Online" animation="shift-away" arrow={false}>
                                            <i className={`fad fa-circle text-2xl text-online`} />
                                        </Tippy>
                                        </div>
                                    </div>
                                    </div>
                                    <br></br>
                                    <a target="_blank" rel="norefferer" href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot">
                                      <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                                      <i className={`fas fa-robot fa-2x text-white`} />
                                      Invite Cathy
                                      <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4 animate-bounce" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                                      </div>
                                  </a>
                                </div>
                            </div>
      </div>
      <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8"/>
      <div className="py-10 max-w-3xl mx-auto">
      <h2 className="animateHeader text-4xl font-extrabold text-center text-white">
        <i className={"text-amber-400 fa-solid fa-stars fa-2x"}/> Features
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-0 lg:gap-x-12 py-4">
          <div className="col-span-4">
            <p className="text-white text-4xl font-bold text-center" dangerouslySetInnerHTML={{ __html:"Cathy" }} />
            <p className="text-white text-md font-medium text-gray-500/75" dangerouslySetInnerHTML={{ __html: "How about creating the best environment to relax yourself with your own emotions?" }}/>
            <a href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fas fa-robot mr-2" /> Invite Cathy
            </a>
            <a href="https://discord.gg/v7C7EhPa3P" className={"mt-10 flex items-center px-4 justify-center gap-x-2 shadow-lg shadow-amber-600/20 cursor-pointer rounded-xl py-4 font-medium bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white"}>
              <i className="fa fa-share-alt" /> Join Our Server
            </a>
          </div>
          <div className="col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`fa-solid fa-calendar-days text-2xl text-amber-500`} /> Absences</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">This features will help you to counting your server staff activity, complettly advance.</p>
                </div>
              </div> */}
            <div className="max-w-md mx-auto w-full bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            {/* <img src="/img/absensi.png"  width="1024" className="hidden bg-no-repeat bg-center mb-5 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" /> */}
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white hover:underline text-center">
                    <i className={`fa-solid fa-calendar-days text-2xl text-amber-500`} /> Absences</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">This features will help you to counting your server staff activity, complettly advance.</p>
                    </div>
                    {/* <img src="/img/absensi.png" width="256" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto bg-center bg-contain" /> */}
                </div>
                </div>
              {/* <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`fa-solid fa-stopwatch text-2xl text-amber-500`}/> Message counter</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">This feature will help you to track chat activity in specified channel. Mostly used for server events.</p>
                </div>
              </div> */}
              <div className="max-w-md mx-auto w-full bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            {/* <img src="/img/messagecounter.png"  width="1024" className="hidden bg-no-repeat bg-center mb-5 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" /> */}
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white hover:underline text-center">
                    <i className={`fa-solid fa-stopwatch text-2xl text-amber-500`}/> Message counter</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">This features will help you to counting your server staff activity, complettly advance.</p>
                    </div>
                    {/* <img src="/img/messagecounter.png" width="256" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto bg-center bg-contain" /> */}
                </div>
                </div>
              {/* <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`text-2xl text-amber-500 fa-solid fa-radio`} /> Radio</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">Who loves to listening Indonesian Radio? We have 11 different Indonesian Radio Stations with clearly sound.</p>
                </div>
              </div> */}
              <div className="max-w-md mx-auto w-full bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            {/* <img src="/img/radio2.png"  width="295" className="hidden bg-no-repeat bg-center mb-5 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" /> */}
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white hover:underline text-center">
                    <i className={`text-2xl text-amber-500 fa-solid fa-radio`} /> Radio</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Who loves to listening Indonesian Radio? We have 11 different Indonesian Radio Stations with clearly sound.</p>
                    </div>
                    {/* <img src="/img/radio2.png" width="256" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto bg-center bg-contain" /> */}
                </div>
                </div>
              {/* <div>
                <div className="text-white-300/50">
                  <h2 className="mt-1 leading-tight font-semibold text-2xl text-white hover:underline text-center">
                  <i className={`fa-solid fa-gamepad text-2xl text-amber-500`} /> Mini Games</h2>
                  <p className="text-center font-medium line-clamp-4 text-gray-500/75">Just a little Indonesian mini games like roll, truth or dare and SOS</p>
                </div>
              </div> */}
            <div className="max-w-md w-full bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            {/* <img src="/img/minigames.png"  width="1024" className="hidden bg-no-repeat bg-center mb-5 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" /> */}
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white hover:underline text-center">
                    <i className={`fa-solid fa-gamepad text-2xl text-amber-500`} /> Mini Games</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Just a little Indonesian mini games like roll, truth or dare and SOS</p>
                    </div>
                    {/* <img src="/img/minigames.png" width="256" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto bg-center bg-contain" /> */}
                </div>
                </div>
          </div>
      </div>
      <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8"/>
          <div className="col-span-1 grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
            <div className="max-w-md mx-auto w-full bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            <img src="/img/help.png"  width="1024" className="hidden bg-no-repeat bg-center mb-5 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" />
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-indigo-500 hover:underline text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity</p>
                    </div>
                    <img src="/img/help.png" width="256" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto bg-center bg-contain" />
                </div>
                </div>
                <div className="max-w-md mx-auto w-full bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto bg-center bg-contain" width="330" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    {/* <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-indigo-500 hover:underline text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using Indonesian language, helpfull for your server events and daily activity</p>
                    </div> */}
                </div>
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 shadow-xl mx-auto lg:block rounded-xl shadow-black bg-contain" width="330" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                </div>
            </div>
      </>
  )
}
