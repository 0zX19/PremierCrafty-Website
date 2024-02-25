import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';
import { BsRobot, BsShareFill  } from "react-icons/bs";

export default function BotCathy() {
	
  return (
    <>
          <div className="relative flex-col items-center max-w-screen-xl md:px-5 mx-auto md:flex-row py-6 sm:py-5 md:grid-rows-1 grid-cols-1 sm:grid-cols-1 sm:grid-flow-col grid grid-flow-row">
        <div className="relative gap-4 items-center md:px-5 py-6 sm:py-5 grid-cols-1 lg:grid-cols-2 grid">
          <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 gap-x-8 animation-timing-function animate-fade-right animate-once animate-ease-in-out animate-alternate animate-fill-backwards">
          <h1 className="antialiased text-white text-3xl font-bold lg:text-4xl  text-black-600 leading-relaxed">
          Time to add Cathy to <span class="text-indigo-600">your server</span>.
            </h1>
            <p className="antialiased mt-4 mb-6 text-lg text-white font-semibold">
              <a className="font-semibold text-white">
              Multipurpose discord bot using english language, helpfull for your server events and daily activity
              </a>
            </p>
            <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
              <a target="__blank" href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot">
                <button className="font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl">
                <BsRobot  className="text-xl font-medium text-white mr-3" alt="Instagram" width="100" />
                  Add to Discord
                </button>
              </a>
              <a target="__blank" href="https://discord.gg/CV5WQuWf9G">
                <button className="font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl">
                <BsShareFill  className="text-xl font-medium text-white mr-3" alt="Discord" width="100" />
                  Support Discord
                </button>
              </a>
            </div>
          </div>
          <div className="flex md:flex sm:flex w-full justify-center">
            <div className="w-full justify-between">
              <span className="undrag pointer-events-none -top-[10vw] h-[29vw] items-center justify-between shadow-2xl">
                <img
                  width="650"
                  src="/img/cathy.png"
                  className="rounded-lg w-full drop-shadow-xl animation-timing-function animate-fade-left animate-once animate-ease-in-out animate-alternate animate-fill-backwards"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="w-full my-10">
        <div className="md:flex w-full justify-center">
      <img width="600" className="rounded-lg" src="/img/cathy.png" />
      </div>
      <p className="mt-6 animateHeader text-4xl font-extrabold text-center text-white">
        Time to add Cathy to <span class="text-indigo-600">your server</span>.
        </p>
        <p className="animateHeader text-white text-opacity-50 text-center mt-5 text-xl font-semibold">
        Multipurpose discord bot using english language, helpfull for your server events and daily activity
	      </p>
        <div className="animateHeader mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-5" width="16">
        <div className="flex items-center max-w-3xl mx-auto">
      <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 rounded-lg w-full h-auto mt-6" height="300">
                                <div className="relative">
                                    <div className="flex flex-col lg:flex-row justify-between w-full p-6 px-8 items-center h-full">
                                    <div className="flex flex-col lg:justify-start justify-center items-center lg:items-start mt-5 lg:mt-0 w-full">
                                        <div className="flex items-center">
                                        <p className="flex items-center text-white text-4xl font-semibold">
                                        Cathy
                                        </p>
                                        </div>
                                        <div className="py-2 right-5"/>
                                        <div className="text-center gap-5">
                                          <Tippy content={`Add to Discord`} animation="shift-away" arrow={false}>
                                        <button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-light-blue-500 hover:bg-light-blue-500/10 active:bg-light-blue-500/30">
                                            <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                                            <Link
                                                href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot"
                                              >
                                            <BsRobot  className="text-xl font-medium transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white" alt="Instagram" width="150" />
                                              </Link>
                                            </span>
                                        </button>
                                          </Tippy>
                                        <Tippy content={`Support Server`} animation="shift-away" arrow={false}>
                                        <button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-light-blue-500 hover:bg-light-blue-500/10 active:bg-light-blue-500/30">
                                            <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                                            <Link
                                                href="https://discord.gg/CV5WQuWf9G"
                                              >
                                            <BsShareFill  className="text-xl font-medium transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white" alt="Discord" width="150" />
                                              </Link>
                                            </span>
                                        </button>
                                        </Tippy>
                                  </div>
                                        <p className="text-white/50 text-md mt-3">
                                        <a className="text-white font-sans subpixel-antialiased text-center font-semibold">A cool multipurpose discord bot which can server all your needs</a>
                                        </p>
                                    </div>
                                    <div className={`order-first lg:order-last flex-shrink-0 relative w-[160px] h-[160px] rounded-full pulse-avatar-online `}>
                                    <img alt="cathy" src={`/img/cathy.png`} width="160" height="160" className={`bg-neutral-700 w-[160px] h-[160px] rounded-full`} />
                                        <div className={`bg-[#46f154] rounded-full px-[4px] py-[1px] flex items-center absolute bottom-0 right-4`}>
                                        <Tippy content="Online" animation="shift-away" arrow={false}>
                                            <i className={`fad fa-circle text-2xl text-online`} />
                                        </Tippy>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            </div>
      </div>
        </div>
      </div> */}
      <div className="py-10"></div>
      <section className="py-12 sm:py-12 lg:py-16">
    <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center xl:max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight text-gray-50 sm:text-4xl xl:text-5xl mb-6">Features</h2>
        </div>
        <div
            className="grid max-w-4xl lg:max-w-6xl grid-cols-1 mx-auto mt-8 text-center gap-y-4 sm:gap-x-8 sm:grid-cols-2 lg:grid-cols-2 sm:mt-12 lg:mt-20 sm:text-left">
            <div className="relative">
                <div className="absolute -inset-1">
                    <div
                        className="w-full h-full rotate-180 opacity-30 blur-lg filter bg-gradient-to-r from-yellow-400 via-pink-500 to-green-600">
                    </div>
                </div>
                <div className="relative overflow-hidden bg-white shadow-md rounded-xl h-full">
                    <div className="p-9"><i className={`text-2xl text-amber-500 fa fa-shield`} />
                        <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Security</h3>
                        <p className="mt-6 text-base text-gray-600">An open source safe bot that you can browse and help us develop.</p>
                    </div>
                </div>
            </div>
            <div className="relative">
                <div className="absolute -inset-1">
                    <div
                        className="w-full h-full rotate-180 opacity-30 blur-lg filter bg-gradient-to-r from-yellow-400 via-pink-500 to-green-600">
                    </div>
                </div>
                <div className="relative overflow-hidden bg-white shadow-md rounded-xl h-full">
                    <div className="p-9"><i className={`fa fa-cogs text-2xl text-amber-500`} />
                        <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Moderation</h3>
                        <p className="mt-6 text-base text-gray-600">Moderate your server with a wide range of commands. From simple ones like kick and ban to more advanced ones like purge and mute.</p>
                    </div>
                </div>
            </div>
            <div className="overflow-hidden bg-white shadow-md rounded-xl">
                <div className="p-9"><i className={`text-2xl text-amber-500 fa fa-ticket`} />
                    <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Ticket</h3>
                    <p className="mt-6 text-base text-gray-600">This is a system ticket, the special command is very perfect and detailed</p>
                </div>
            </div>
            <div className="relative">
                <div className="absolute -inset-1">
                    <div
                        className="w-full h-full rotate-180 opacity-30 blur-lg filter bg-gradient-to-r from-yellow-400 via-pink-500 to-green-600">
                    </div>
                </div>
                <div className="relative overflow-hidden bg-white shadow-md rounded-xl h-full">
                    <div className="p-9"><i className={`fa fa-cogs text-2xl text-amber-500`} />
                        <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Optimization
                        </h3>
                        <p className="mt-6 text-base text-gray-600">With fast and customizable settings specific to your server, Cathy gives you a musical pleasure to the fullest.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
      <div className="py-10"></div>
              <div className="mt-19 max-auto py-20">
          <div className="col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-5 gap-x-8">
            <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 drop-shadow-lg max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            <img src="/img/help2.png" width="1024" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
            <img src="/img/help2.png" width="540" height="400" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" />  
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using english language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
            </div>
            <div className="flex md:flex sm:flex xs:flex w-full">
              <div className="w-full justify-center">
              <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" width="400" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                      <div className="md:flex">
                          <div className="md:shrink-0">
                          </div>
                      </div>
                      <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-xl bg-contain" width="600" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
              </div>
            </div>
          </div>
      </div>
      {/* <div className="mt-19 max-auto py-20">
        <div className="col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-5 gap-x-8 ">
          <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 drop-shadow-lg max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            <img src="/img/help2.png" width="1024" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
            <img src="/img/help2.png" width="550" height="400" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" />  
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using english language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
          </div>
          <div className="flex md:flex sm:flex xs:flex w-full">
            <div className="w-full justify-between">
            <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" width="430" height="600" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                    <div className="md:flex">
                        <div className="md:shrink-0">
                        </div>
                    </div>
                    <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-xl bg-contain" width="550" height="600" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
            </div>
          </div>
        </div>
    </div> */}
          {/* <div className="grid grid-cols-1 lg:grid-cols-2 col-start-2 col-span-8 gap-x-8 gap-y-4">
            <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 drop-shadow-lg max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            <img src="/img/help2.png" width="1024" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
            <img src="/img/help2.png" width="550" height="400" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" />  
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using english language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
            <div className="max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" width="330" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                </div>
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-xl bg-contain" width="550" height="600" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                </div>
            </div> */}
            <div className="py-10"></div>
      </>
  )
}
