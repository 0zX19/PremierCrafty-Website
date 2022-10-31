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
<div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
            <div class="p-8">
            <img src="/img/merta.png"  width="356" className="hidden bg-no-repeat bg-center rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto lg:block rounded-xl shadow-xl shadow-black" />
            </div>
            <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer">
                <div class="md:flex">
                    {/* <div class="md:shrink-0">
                    </div> */}
                    <div class="p-8">
                    <img src="/img/merta.png"  width="356" className="lg:hidden rounded-xl mb-5 shadow-xl shadow-black max-w-md mx-auto" />
                    </div>
                    <div class="p-8">
                    <a class="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">! ☠ | mer.</a>
                    <a className="text-md font-normal text-white/25 h-24"> | IT Support</a>
                    <p class="mt-2 text-left text-white-500/150 list-inside text-slate-500 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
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
                    </div>
                </div>
                </a>
                </div>
            </div>
    </>
  )
  }
