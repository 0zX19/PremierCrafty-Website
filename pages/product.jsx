import React from "react";
import Image from "next/image";
import Link from "next/link";
import Tippy from '@tippyjs/react';
import { BsDiscord   } from "react-icons/bs";

export default function About() {
  return (
    <>
    <div className="py-20"/>
      <div className="py-20 mb-30 max-w-3xl mx-auto">
      <div className="md:flex w-full justify-center">
      <img width="600" src="/img/keranjang2.png" />
      </div>
        <p className="animateHeader text-4xl font-extrabold text-center text-white">
        Our Product
	  </p>
      </div>
      <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
      <div className="py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-10 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg h-auto justify-evenly place-content-center ease-out duration-300">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-10 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg h-auto justify-evenly place-content-center ease-out duration-300">
                {/* Server Builder */}
                <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly">
                <img alt="serverbuilder" src="/img/discordbot.png" width="1024" className="rounded-lg" height="512" />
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
    <div>
           <div className="py-20 mt-8 max-w-3xl mx-auto">
           <div className="w-full my-11">
            <div class="w-full justify-center md:flex">
            <img width="500" className="rounded-lg" src="/img/hosting.png" />
              </div>
            </div>
            <h1 className="animateHeader text-4xl font-extrabold underline underline-offset-8 decoration-sky-500 text-center text-white">
              <i className={"text-amber-400 mr-2"}/> Hosting Bot
              </h1>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 w-full gap-10 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg h-auto justify-evenly place-content-center ease-out duration-300">
            {/* Public Bot */}
            <div className="max-w-sm rounded overflow-hidden shadow-lg">
              <img className="w-full" src="/img/server.png" alt="Sunset in the mountains"/>
              <div className="px-6 py-4">
                <div className="text-indigo-500 font-bold text-xl mb-2 text-center">Public Bot</div>
                <p className="text-white text-base text-center">
                    ⏰ <a className="font-semibold text-lg">Rp50.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/bln</a>
                    <br/>
                    ⏰ <a className="font-semibold text-lg">Rp100.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/2 bln</a>
                    </p>
              </div>
              <div className="px-6 pt-4 pb-2">
              <a target="_blank" rel="norefferer" href="https://discord.gg/GYNcxGSQ4B">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <BsDiscord  className="mr-3"/>
                    Get Started
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
              </div>
            </div>
            {/* Akhir Public Bot */}

          {/* Private Bot */}
            <div className="max-w-sm rounded overflow-hidden shadow-lg">
              <img className="w-full" src="/img/server.png" alt="Sunset in the mountains"/>
              <div className="px-6 py-4">
                <div className="text-indigo-500 font-bold text-xl text-center mb-2">Private Bot</div>
                <p className="text-white text-base text-center">
                    ⏰ <a className="font-semibold text-lg">Rp35.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/bln</a>
                    <br/>
                    ⏰ <a className="font-semibold text-lg">Rp60.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/2 bln</a>
                    </p>
              </div>
              <div className="px-6 pt-4 pb-2">
              <a target="_blank" rel="norefferer" href="https://discord.gg/GYNcxGSQ4B">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <BsDiscord  className="mr-3"/>
                    Get Started
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
              </div>
            </div>
            {/* Akhir Private Bot */}
                
                {/* Public Bot */}
                {/* <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full text-center justify-center">
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Public Bot</p>
                  <p className="text-lg font-semibold text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                    ⏰ Hosting 30D | Rp50.000
                    <br/>
                    ⏰ Hosting 60D | Rp100.000
                    </p>
                </a> */}
                 {/* akhir Public Bot */}
                
                {/* Source code */}
                {/* <a className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full text-center justify-center">
                  <p className="text-indigo-500 text-xl font-semibold mt-5">Private Bot</p>
                  <p className="text-lg font-semibold text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                    ⏰ Hosting 30D | Rp35.000
                    <br/>
                    ⏰ Hosting 60D | Rp60.000
                    </p>
                </a> */}
                {/* akhir Source code */}
            </div>
            </div>
            <div className="py-20 mt-10">
           <div className="w-full my-15">
            </div>
            <h1 className="animateHeader text-2xl md:text-2xl sm:text-2xl lg:text-4xl font-extrabold underline underline-offset-8 decoration-sky-500 text-center text-white">
              <i className={"text-amber-400 mr-2"}/> Accepted Payment Method
              </h1>
            </div>
            <div className="col-span-auto">

            <div className="grid grid-cols-2 gap-x-11 gap-y-11 md:grid-cols-4 lg:grid-cols-5 flex-row md:flex sm:flex md:mx-auto mx-auto justify-center items-center w-full h-full mt-2 mb-4">
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`083 114 398 015`} animation="shift-away" arrow={false}>
                  <a >
                    <img width="100" className="rounded-lg" src="/img/logo dana.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`083 114 398 015`} animation="shift-away" arrow={false}>
                  <a >
                    <img width="100" className="rounded-lg" src="/img/logo gopay.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`9000044146521 a/n Putu Merta Perdana`} animation="shift-away" arrow={false}>
                  <a >
                    <img width="100" className="rounded-lg" src="/img/logomandi.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`andrih1997`} animation="shift-away" arrow={false}>
                  <a target="_blank" href="https://www.paypal.com/paypalme/andrih1997">
                    <img width="100" className="rounded-lg" src="/img/paypal.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`08886934142`} animation="shift-away" arrow={false}>
                  <a>
                    <img width="100" className="rounded-lg" src="/img/logo ovo.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`8550418127 a/n Indri Cahyani`} animation="shift-away" arrow={false}>
                  <a>
                    <img width="100" className="rounded-lg" src="/img/bca.png"/>
                  </a>
                </Tippy>
              </div>
            </div>
            </div>
            <div className="py-20"/>
    </>
  )
  }
