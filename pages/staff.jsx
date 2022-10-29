import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
export default function Staff() {

  return (
    <>
<div className="py-20 place-content-center">
        <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
            <i className="text-amber-400 mr-2 fa-solid fa-users"/> Staff & Teams
        </h1>
        <div className="py-20"/>

        <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-center text-white">
        <h2 className="text-amber-400 mr-2">Owner</h2>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly place-content-center">

                {/* Merta */}
                <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">! ☠ | mer.</p>
                  <a className="text-md font-normal text-white/25 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Github</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Premier Crafty</p>
                    </div>
                </a>
                </a>
                {/* akhir Merta */}
            </div>
        </div>
      
        <div className="py-4 justify-items-center items-center w-full h-auto place-content-center">
        <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-white text-center">
        <h2 className="text-amber-400 mr-2">Administrator</h2>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
                 {/* HEN HEN */}
                 <a href="https://discord.com/users/751662041034522685" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                  <img alt="henhen" src="/img/henhen.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Hen Hen</p>
                  <a className="text-md font-normal text-white/25 h-24">Head Staff</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hello, I am Hen Public Administration at Premier Crafty.  I am also part of the Design Team .  Nice to work with you.</p>
                  <a  target="_blank" rel="norefferer" href="https://www.instagram.com/hennyvincensia/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.com/users/751662041034522685">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://vincensiaaahenny@gmail.com">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-duotone fa-mailbox fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Email</p>
                    </div>
                </a>
                </a>
                 {/* akhir HEN HEN */}
            </div>
</div>

    </>
  )
  }
