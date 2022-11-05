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
</div>
            
<div className="py-4">

{/* Owner */}

        <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
        <i className="fa-solid fa-user-tie text-amber-400 mr-2"/>
        Owner
        </h1>
        <div className="flex flex-col items-center bg-white rounded-lg border shadow-md md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                <a href="https://discord.com/users/294048373969911819" class="flex flex-col items-center bg-white rounded-lg border shadow-md md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                    <img class="object-cover w-full h-96 rounded-t-lg md:h-auto md:w-48 md:rounded-none md:rounded-l-lg" src="/img/merta.png" alt="Merta"/>
                    <div class="flex flex-col justify-between p-4 leading-normal">
                        <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">! ☠ | mer.</h5>
                        <a className="text-md font-normal text-indigo-500 h-10">IT Support</a>
                        <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                    </div>
                        <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                            <div className="mt-3 flex items-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">
                                <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                            </div>
                        </a>
                        <a target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                            <div className="mt-2 flex items-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">
                                <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                            </div>
                        </a>
                </a>

                <a href="https://discord.com/users/294048373969911819" class="flex flex-col items-center bg-white rounded-lg border shadow-md md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                    <img class="object-cover w-full h-96 rounded-t-lg md:h-auto md:w-48 md:rounded-none md:rounded-l-lg" src="/img/merta.png" alt="Merta"/>
                    <div class="flex flex-col justify-between p-4 leading-normal">
                        <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">! ☠ | mer.</h5>
                        <a className="text-md font-normal text-indigo-500 h-10">IT Support</a>
                        <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                    </div>
                        <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                            <div className="mt-3 flex items-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">
                                <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                            </div>
                        </a>
                        <a target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                            <div className="mt-2 flex items-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">
                                <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                            </div>
                        </a>
                </a>



                {/* Merta */}
                {/* <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg border-4 border-sky-500">
                  <img alt="Merta" src="/img/merta.png" className="object-cover w-full h-96 rounded-t-lg md:h-auto md:w-48 md:rounded-none md:rounded-l-lg"/>
                  <div class="flex flex-col justify-between p-4 leading-normal">
                  <p className="mb-2 text-2xl font-bold tracking-tight dark:text-white">! ☠ | mer.</p>
                  <a className="text-md font-normal text-indigo-500 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                </div>

                <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex items-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex items-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                    </div>
                </a>
                </div>
                
            

                </a> */}
                {/* akhir Merta */}
            </div>
        </div>
{/* Akhir Owner */}
<div className="py-4"/>
{/* Administrator */}      
<div className="py-4 justify-items-center items-center w-full h-auto place-content-center">
        <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-white text-center">
        <h2 className="text-amber-400 mr-2">Administrator</h2>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
                {/* HEN HEN */}
                <a href="https://discord.com/users/751662041034522685" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                  <img alt="henhen" src="/img/henhen.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Hen Hen</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Head Staff</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hello, I am Hen Public Administration at Premier Crafty.  I am also part of the Design Team .  Nice to work with you.</p>
                  <a  target="_blank" rel="norefferer" href="https://www.instagram.com/hennyvincensia/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.com/users/751662041034522685">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-duotone fa-mailbox fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">vincensiaaahenny@gmail.com</p>
                    </div>
                </a>
                 {/* akhir HEN HEN */}
            </div>
</div>
{/* Akhir Administrator */}
<div className="py-4"/>
{/* Developer */}
<div className="py-4 justify-items-center items-center w-full h-auto place-content-center">
        <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-white text-center">
        <h2 className="text-amber-400 mr-2">Developer</h2>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
                {/* Toki */}
                <a href="https://discord.com/users/242969117479403520" target="_blank" rel="noreferrer" height="312" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly border-4 border-sky-500">
                  <img alt="Toki" src="/img/toki.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">1intan99</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Just a simple person.</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/242969117479403520">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/ameliakiara">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Github</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Dev Raiden</p>
                    </div>
                </a>
                </a>
                {/* Akhir Toki */}

                {/* Andri Hermawan */}
                <a  href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly border-4 border-sky-500">
                  <img alt="Andri" src="/img/andri.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Andri Hermawan</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Web Developer/Front End Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi there 👋</p>
                  <a  target="_blank" rel="norefferer" href=" https://instagram.com/andrih_19/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/795708124442918913">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/andrihermawan1997">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Github</p>
                    </div>
                </a>
                </a>
                 {/* akhir Andri Hermawan */}
            </div>
</div>
{/* Akhir Developer */}
<div className="py-4"/>
{/* Staff */}
<div className="py-4 justify-items-center items-center w-full h-auto place-content-center">
        <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-white text-center">
        <h2 className="text-amber-400 mr-2">Staff</h2>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly ">
          
                {/* Awan Amora*/}
                <a href="https://discord.com/users/515872234317807617" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly border-4 border-sky-500">
                  <img alt="Awan" src="/img/awan2.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Awan Amora</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Media Digital</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> hi everyone im awan, such an honor to be your assistant.</p>
                  <a target="_blank" rel="norefferer" href="https://www.instagram.com/lowkeyfely/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/515872234317807617">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-duotone fa-mailbox fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">felgun11@gmail.com</p>
                    </div>
                </a>
                 {/* akhir Awan Amora*/}


                {/* Claraaa */}
                <a href="https://discord.com/users/750393138249465937" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly border-4 border-sky-500">
                  <img alt="claraa" src="/img/clara.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Claraaa</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Marketing</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> im Claraa, from Vietnam. Part of Premier Crafty as a marketing staff.</p>
                  <a target="_blank" rel="norefferer" href="https://www.instagram.com/lowkeyfely/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-sm flex items-center px-4 justify-center text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/750393138249465937">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm flex items-center px-4 justify-center text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-duotone fa-mailbox fa-2x text-white/100`} />
                        <p className="text-sm flex items-center px-4 justify-center text-white/50 hover:text-white hover:underline transform duration-200">claracathrine09@gmail.com</p>
                    </div>
                </a>
                 {/* akhir Claraaa*/}
            </div>
</div>
{/* Akhir Staff */}
<div className="py-4"/>
{/* Graphic Design */}
<div className="py-4 justify-items-center items-center w-full h-auto place-content-center">
        <div className="animateHeader text-4xl mb-8 flex items-center font-extrabold justify-between text-white text-center">
        <h2 className="text-amber-400 mr-2">Graphic Design</h2>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly">
          
                {/* Artana Putra */}
                <a href="https://discord.com/users/371163910805520386" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly border-4 border-sky-500">
                  <img alt="Artana" src="/img/artana.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Artana Putra</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Designer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Emotions can be described by arts</p>
                  <a target="_blank" rel="norefferer" href="https://www.instagram.com/artanaputra22/">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Instagram</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/371163910805520386">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">Discord</p>
                    </div>
                </a>
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-duotone fa-mailbox fa-2x text-white/100`} />
                        <p className="text-sm text-white/50 hover:text-white hover:underline transform duration-200">testgigan@gmail.com</p>
                    </div>
                </a>
                 {/* akhir Artana Putra */}
            </div>
</div>
{/* akhir Graphic Design */}
    </>
  )
  }
