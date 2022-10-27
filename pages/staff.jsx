import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
export default function Staff() {
    const { data: _projects } = swr('/api/staff');
    const projects = _projects ? _projects : null;

  return (
    <>
          {/* <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                    <i className="text-amber-400 mr-2 fa-sharp fa-solid fa-code"/> Developer
                </h1>
      <div className="py-20">
      <div className="w-full my-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center mt-2 items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-start">
                ==Andri==
                <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full">
                  <img alt="Andri" src="/img/andri.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Andri Hermawan</p>
                  <a className="text-md font-normal text-white/25 h-24">Web Developer/Front End Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi there 👋</p>
                  <a href=" https://instagram.com/andrih_19/">
                    <div className="flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">@andrih_19</p>
                    </div>
                </a>
                <a href="https://discord.com/users/795708124442918913">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Λndri Hermawan#8493</p>
                    </div>
                </a>
                <a href="https://github.com/andrihermawan1997">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">andrihermawan1997</p>
                    </div>
                </a>
                </a>
                ==mer.==
                <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">! ☠ | mer.</p>
                  <a className="text-md font-normal text-white/25 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">! ☠ | mer.#2878</p>
                    </div>
                </a>
                <a href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">mertaperdana</p>
                    </div>
                </a>
                <a href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Premier Crafty</p>
                    </div>
                </a>
                </a>
                ==Toki==
                <a href="https://discord.com/users/242969117479403520" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">1intan99</p>
                  <a className="text-md font-normal text-white/25 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Just a simple person.</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">1intan99#0157</p>
                    </div>
                </a>
                <a href="https://github.com/ameliakiara">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">mertaperdana</p>
                    </div>
                </a>
                <a href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Devreiden</p>
                    </div>
                </a>
                </a>
            </div>
        </div>
      </div> */}

<div className="py-20">
        <p className="text-3xl text-white font-semibold text-center fa-sharp fa-solid fa-code">Developer</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center mt-2">
          {_projects ? (
            projects ? (
              projects.map((_, __) => (
                <a href={_.link} target="_blank" rel="noreferrer" key={__} className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full">
                  <img alt="andrihermawan" src={_.image} width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">{_.name}</p>
                  <p className="text-md font-normal text-white/25 h-24">{_.work}</p>
                  <p className="text-md font-normal text-white/50 h-24 overflow-small" style={{ "overflow": 'auto' }}>{_.description}</p>
                </a>
              ))
            ) : (
              Array.from({ length: 3 }).map((_, __) => (
                <div key={__} className="bg-neutral-800/20 p-4 rounded-lg w-full">
                  <div className="flex-shrink-0 w-[100%] h-[8.6rem]">
                    <div className="w-full h-full bg-neutral-700/30 rounded-lg animate-pulse" />
                  </div>
                  <div className="bg-neutral-700/30 animate-pulse w-1/2 h-[24px] rounded-md mt-5" />
                  <div className="mt-2 bg-neutral-700/30 animate-pulse w-full h-[96px] rounded-md" />
                </div>
              ))
            )
          ) : (
            Array.from({ length: 3 }).map((_, __) => (
              <div key={__} className="bg-neutral-800/20 p-4 rounded-lg w-full">
                <div className="flex-shrink-0 w-[100%] h-[8.6rem]">
                  <div className="w-full h-full bg-neutral-700/30 rounded-lg animate-pulse" />
                </div>
                <div className="bg-neutral-700/30 animate-pulse w-1/2 h-[24px] rounded-md mt-5" />
                <div className="mt-2 bg-neutral-700/30 animate-pulse w-full h-[96px] rounded-md" />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
  }
