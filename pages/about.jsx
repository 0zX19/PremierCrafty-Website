import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <>
      <div className="py-20 mb-30 max-w-3xl mx-auto">
        <div className="flex w-full justify-center">
      <img width="500" height="50" src="/img/banner2.jpg" />
      </div>
        <p className="animateHeader text-white font-semibold font-mono text-sky-300/100 text-opacity-50 text-center mt-5 uppercase">
        Indonesian Market and Developers Team. Serving everything you need for your discord server. Starting Discord Bot Commissions, Server Builder, etc.
	  </p>
        <div className="animateHeader mt-10 flex flex-wrap items-center justify-center gap-x-4">
            <Link href={"https://discord.gg/v7C7EhPa3P"}>
              <a
                className={
                  "flex items-center px-6 justify-center gap-x-2 shadow-lg shadow-amber-600/20 rounded-xl py-4 font-medium bg-gradient-to-bl from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white" 
                }
              >
        <i className="fa fa-share-alt" /> Join Us Server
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
                    <i className="fa fa-handshake text-amber-400 mr-2" />
                    Projects
                </h1>
      </div>
      <div className="lg:max-w-screen-lg mt-10 mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">

                  <div className="flex flex-col justify-center text-white rounded">
                        <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                            <div>
                            <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                                <h1 className="text-white text-xl font-semibold mt-5">BOT DEVELOPER</h1>        
                                <div className="flex items-center mt-1">
                                    <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                                    We developing every discord bot you need. Public or private. Music, moderation, giveaway, etc.
                                    </p>
                                </div>     
                            </div>
                        </div>
                    </div>
                    <div className="pr-0.5"></div>
                    <div className="flex flex-col justify-center text-white rounded">
                        <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                            <div>
                            <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                                <h1 className="text-white text-xl font-semibold mt-5">SERVER BUILDER</h1>        
                                <div className="flex items-center mt-1">
                                    <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                                    Serving every discord server you need. Community, private, market. Single portal or multi portal.
                                    </p>
                                </div>     
                            </div>
                        </div>
                    </div>
    </div>
    <div className="py-10"></div>
    <div className="lg:max-w-screen-lg mt-10 mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">

<div className="flex flex-col justify-center text-white rounded">
      <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
          <div>
          <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
              <h1 className="text-white text-xl font-semibold mt-5">BOT DEVELOPER</h1>        
              <div className="flex items-center mt-1">
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                  We developing every discord bot you need. Public or private. Music, moderation, giveaway, etc.
                  </p>
              </div>     
          </div>
      </div>
  </div>
  <div className="pr-0.5"></div>
  <div className="flex flex-col justify-center text-white rounded">
      <div className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
          <div>
          <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
              <h1 className="text-white text-xl font-semibold mt-5">SERVER BUILDER</h1>        
              <div className="flex items-center mt-1">
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>
                  Serving every discord server you need. Community, private, market. Single portal or multi portal.
                  </p>
              </div>     
          </div>
      </div>
  </div>
</div>
<div className="py-10"></div>

    </>
  )
  }
