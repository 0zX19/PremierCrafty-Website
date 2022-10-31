import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
export default function Staff() {

  return (
    <>
    <div className="py-4 mb-30 max-w-3xl mx-auto">
        <div className="flex w-full justify-center">
      <img width="500" height="100" src="/img/bck2.png" />
      </div>
      
      <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                    <i className="fa-solid fa-users text-amber-400 mr-2" />
                    Staff & Teams
                </h1>
  <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
        <Image width="600" height="600" src="/img/crafty.png"  />
        </div>
  <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image  width="600" height="600" src="/img/crafty.png"  />
        </div>
</div>
<div className="py-4 place-content-center">
 <div className="py-20"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly place-content-center ease-out duration-300">

                {/* Yukkuri Studio */}
                <a href="https://github.com/Yukkuri-Studio/yukkuri-lava" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                  <img alt="Yukkuri Studio" src="https://cdn.discordapp.com/attachments/892640940286681088/1009248321321316382/Yukkuri_Studio.jpg" width="1024" className="rounded-lg" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Yukkuri Studio</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>An Community that focusing to make Open Source Project with a High Quality and Free to use</p>
                </a>
                {/* akhir Yukkuri Studio */}

                 {/*  The Next Generation  */}
                <a href="https://discord.gg/v7C7EhPa3P" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                  <img alt="The Next Generation" src="https://media.discordapp.net/attachments/745619299451797567/1026778941429649489/NEW_LOGO_TNG_transparent-01.png?width=480&height=480" width="1024" className="rounded-lg" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">The Next Generation</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hi guys! Are you confused about to socialize but afraid of a foreigner? The Next Generation server wants to invite you to join us.</p>
                </a>
                 {/*  akhir The Next Generation  */}
          
                {/*  Narberal Gamma  */}
                <a href="https://discord.gg/v7C7EhPa3P" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                  <img alt="Eclipse Production" src="https://media.discordapp.net/attachments/892640940286681088/1034100682137018488/fc2af3b08ceecc18e70d272a2a733be0.png?width=432&height=432" width="1024" className="rounded-lg" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Narberal Gamma</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Yo! はじみまして Im Narberal Gamma from Nazarick bring you a high quality music player for your daily production.</p>
                </a>
                 {/*  akhir Narberal Gamma  */}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly place-content-center ease-out duration-300">
            <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-center text-white">
                <p className="text-amber-400 mr-2">Owner</p>
            </div>
            
              {/*  Merta  */}
              <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                  <img alt="Eclipse Production" src="/img/eclipselogo.png" width="1024" className="rounded-lg" height="512" />
                  <a className="text-white text-xl font-semibold mt-5">! ☠ | mer.</a>
                  <div className="text-md font-normal text-indigo-500 text-white/25 h-24 uppercase tracking-wide text-sm text-indigo-500 font-semibold">IT Support</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Established since March 29, 2021. We have fun and exciting administrators and members. Stay tuned for interesting info from our server, we will continue to make members feel comfortable on our server.</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200 items-center text-justify">Discord</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200 items-center text-justify">Github</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200 items-center text-justify">Premier Crafty</p>
                    </div>
                </a>
                </a>
                {/* akhir Merta */}

            </div>
        </div>
    </>
  )
  }
