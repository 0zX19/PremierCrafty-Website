import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
export default function Staff() {

  return (
    <>
<div className="py-20">
        <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
            <i className="text-amber-400 mr-2 fa-sharp fa-solid fa-code"/> Developer
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center mt-2 items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-start">
                {/* Andri Hermawan */}
                <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full">
                  <img alt="Andri" src="/img/andri.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Andri Hermawan</p>
                  <a className="text-md font-normal text-white/25 h-24">Web Developer/Front End Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi there 👋</p>
                  <a href=" https://instagram.com/andrih_19/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a href="https://discord.com/users/795708124442918913">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                <a href="https://github.com/andrihermawan1997">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Github</p>
                    </div>
                </a>
                </a>
                 {/* akhir Andri Hermawan */}
                
                {/* Merta */}
                <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full">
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
                <a href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Github</p>
                    </div>
                </a>
                <a href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Premier Crafty</p>
                    </div>
                </a>
                </a>
                {/* akhir Merta */}

                {/* Toki */}
                <a href="https://discord.com/users/242969117479403520" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full">
                  <img alt="Toki" src="/img/toki.jpg" width="1024" className="rounded-lg" height="412" />
                  <p className="text-white text-xl font-semibold mt-5">1intan99</p>
                  <a className="text-md font-normal text-white/25 h-24">Developer</a>
                  <p className="text-md font-normal text-white/90 h-8 md:h-full overflow-small" style={{ "overflow": 'auto' }}>Just a simple person.</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                <a href="https://github.com/ameliakiara">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Github</p>
                    </div>
                </a>
                <a href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Dev Raiden</p>
                    </div>
                </a>
                </a>
                {/* Akhir Toki */}
            </div>
        </div>
        <div className="py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center mt-2 items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-start">
                {/* Awan Amora*/}
                <a href="https://discord.com/users/515872234317807617" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full">
                  <img alt="Awan" src="/img/awan.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Awan Amora</p>
                  <a className="text-md font-normal text-white/25 h-24">Digital Media</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> hi everyone im awan, such an honor to be your assistant.</p>
                  <a href="https://www.instagram.com/lowkeyfely/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a href="https://discord.com/users/515872234317807617">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                <a href="https://felgun11@gmail.com">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Email</p>
                    </div>
                </a>
                </a>
                 {/* akhir Awan Amora*/}
                 <div className="md:flex">
                        <div className="md:shrink-0">
                        <img className="h-48 w-full object-cover md:h-full md:w-48" src="/img/andri.jpg" alt="Modern building architecture"/>
                        </div>
                        <div className="p-8">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Company retreats</div>
                        <a href="#" className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">Incredible accomodation for your team</a>
                        <p className="mt-2 text-slate-500">Looking to take your team away on a retreat to enjoy awesome food and take in some sunshine? We have a list of places to do just that.</p>
                        <a href=" https://instagram.com/andrih_19/">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-instagram fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Instagram</p>
                            </div>
                        </a>
                        <a href="https://discord.com/users/795708124442918913">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-discord fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Discord</p>
                            </div>
                        </a>
                        <a href="https://github.com/andrihermawan1997">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-github fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Github</p>
                            </div>
                        </a>
                        </div>
                    </div>
            </div>
        </div>
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl justify-start">
                    <div className="md:flex">
                        <div className="md:shrink-0">
                        <img className="h-48 w-full object-cover md:h-full md:w-48" src="/img/andri.jpg" alt="Modern building architecture"/>
                        </div>
                        <div className="p-8">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Company retreats</div>
                        <a href="#" className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">Incredible accomodation for your team</a>
                        <p className="mt-2 text-slate-500">Looking to take your team away on a retreat to enjoy awesome food and take in some sunshine? We have a list of places to do just that.</p>
                        <a href=" https://instagram.com/andrih_19/">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-instagram fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Instagram</p>
                            </div>
                        </a>
                        <a href="https://discord.com/users/795708124442918913">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-discord fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Discord</p>
                            </div>
                        </a>
                        <a href="https://github.com/andrihermawan1997">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-github fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Github</p>
                            </div>
                        </a>
                        </div>
                    </div>
        </div>
    </>
  )
  }
