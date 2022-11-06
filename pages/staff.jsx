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
            
<div className="py-20 place-content-center"/>
{/* Owner */}
        <h5 className="py-4 animateHeader text-4xl font-extrabold text-justify text-indigo-500"> Owner</h5>
        <h2  className="py-4 animateHeader text-4xl font-extrabold text-justify text-indigo-500">! ☠ | mer.#2878</h2>
        <div class="max-w-sm bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700">
    <a>
        <img class="rounded-t-lg" src="/img/merta.png" alt="" />
    </a>
    <div class="p-5">
        <a>
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white text-indigo-500">IT Support</h5>
        </a>
        <p class="mb-3 font-normal text-gray-700 dark:text-gray-400 overflow-small" style={{ "overflow": 'auto' }}>Hi people.
        I am mer. Founder of <a className="text-indigo-500" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
        <div class="ml-2 -mr-1 w-4 h-4">
				<a class="link" href="#" data-tippy-content="@twitter_handle"><svg class="h-6 fill-current text-gray-600 hover:text-green-700" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Twitter</title><path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.555-2.005.959-3.127 1.184-.896-.959-2.173-1.559-3.591-1.559-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 2.189 1.394 4.768 2.209 7.557 2.209 9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63.961-.689 1.8-1.56 2.46-2.548l-.047-.02z"/></svg></a>
				<a class="link" href="#" data-tippy-content="@github_handle"><svg class="h-6 fill-current text-gray-600 hover:text-green-700" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>GitHub</title><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a>
				<a class="link" href="#" data-tippy-content="@instagram_handle"><svg class="h-6 fill-current text-gray-600 hover:text-green-700" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Instagram</title><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg></a>
			</div>
    </div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly place-content-center ease-out duration-300">
        <a href="https://discord.com/users/294048373969911819" class="flex flex-col items-center bg-white rounded-lg border shadow-md md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                    <div class="flex flex-col justify-between p-4 leading-normal">
                    <img className="w-96 h-96 rounded-full" src="/img/merta.png" alt="Merta"/>
                        <a className="mb-2 text-md tracking-tight font-normal text-indigo-500 h-5">IT Support</a>
                        <p class="mb-2 font-normal text-gray-700 dark:text-gray-400">Hi people.
                        I am mer. Founder of <a className="text-indigo-500" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                        <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between px-4 py-2 rounded-lg items-center text-center transition ease-in-out delay-150 bg-blue-500 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
                        <i className={`fa-brands fa-discord fa-2x text-white/100`} />
                        <p className="text-sm text-white/100 hover:text-white hover:underline transform duration-200 text-center">Discord</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between px-4 py-2 rounded-lg items-center text-center transition ease-in-out delay-150 bg-blue-500 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-sm text-white/100 hover:text-white hover:underline transform duration-200 text-center">Github</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between px-4 py-2 rounded-lg items-center text-center transition ease-in-out delay-150 bg-blue-500 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
                        <i className={`fa-solid fa-briefcase fa-2x text-white/100`}/>
                        <p className="text-sm text-white/100 hover:text-white hover:underline transform duration-200 text-center">Premier Crafty</p>
                    </div>
                </a> 
                    </div>
                </a>
{/* akhir Owner */}

{/* Administrator */}      
<h5 className="animateHeader text-4xl font-extrabold text-justify text-indigo-500"> Administrator</h5>
        <h2  className="animateHeader text-4xl font-extrabold text-justify text-indigo-500"> ! ☠ | hen.#2878</h2>
                <a href="https://discord.com/users/751662041034522685" class="flex flex-col items-center bg-white rounded-lg border shadow-md md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                    <div class="flex flex-col justify-between p-4 leading-normal">
                    <img className="w-96 h-96 rounded-full" src="/img/henhen.png" alt="hen"/>
                        <a className="mb-2 text-md tracking-tight font-normal text-indigo-500 h-5">Head Staff</a>
                        <p class="mb-2 font-normal text-gray-700 dark:text-gray-400">Hello, I am Hen Public Administration at Premier Crafty.  I am also part of the Design Team .  Nice to work with you.</p>
                        <a target="_blank" rel="norefferer" href="https://www.instagram.com/hennyvincensia/">
                    <div className="mt-2 flex justify-between px-4 py-2 rounded-lg items-center text-center transition ease-in-out delay-150 bg-blue-500 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
                        <i className={`fa-brands fa-instagram fa-2x text-white/100`} />
                        <p className="text-sm text-white/100 hover:text-white hover:underline transform duration-200 text-center">Instagram</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://github.com/mertaperdana">
                    <div className="mt-2 flex justify-between px-4 py-2 rounded-lg items-center text-center transition ease-in-out delay-150 bg-blue-500 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
                        <i className={`fa-brands fa-github fa-2x text-white/100`} />
                        <p className="text-sm text-white/100 hover:text-white hover:underline transform duration-200 text-center">Discord</p>
                    </div>
                </a>
                <a  target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between px-4 py-2 rounded-lg items-center text-center transition ease-in-out delay-150 bg-blue-500 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
                        <i className={`fa-duotone fa-mailbox fa-2x text-white/100`}/>
                        <p className="text-sm text-white/100 hover:text-white hover:underline transform duration-200 text-center">vincensiaaahenny@gmail.com</p>
                    </div>
                </a> 
                    </div>
                </a>
    {/* akhir Administrator */} 
</div>
<div className="py-20"/>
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
