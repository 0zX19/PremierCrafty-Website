import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
export default function Staff() {

  return (
    <>
<div className="py-4 mb-30 max-w-3xl mx-auto">
        <div className="flex w-full justify-center">
      <img width="500" height="100" src="/img/bck3.png" />
      </div>
      
      <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                    <i className="fa-solid fa-user-tie text-amber-400 mr-2"/> 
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
 <div className="py-4"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly hover:place-content-center place-items-center ease-out duration-300">
                {/* Merta */}
                <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly hover:place-content-center border-4 border-sky-500">
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-xl font-semibold mt-5 text-white">! ☠ | mer.</p>
                  <a className="text-md font-normal text-indigo-500 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200 items-center text-justify">Discord</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200 items-center text-justify">Github</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200 items-center text-justify">Premier Crafty</p>
                    </div>
                </a>
                </a>
                {/* akhir Merta */}
            </div>
        </div>

        <div className="py-4 place-content-center">
 <div className="py-4"/>
 <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-white text-center">
        <i className={`fa-solid fa-crown fa-2x text-white/100`} />
        <p className="text-amber-400 mr-2">Owner</p>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly place-items-center ease-out duration-300">
                {/* Merta */}
                <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-xl font-semibold mt-5 text-white">! ☠ | mer.</p>
                  <a className="text-md font-normal text-indigo-500 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200 font-semibold">Discord</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200 font-semibold">Github</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center text-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200 font-semibold">Premier Crafty</p>
                    </div>
                </a>
                </a>
                {/* akhir Merta */}
            </div>
        </div>

    </>
  )
  }
