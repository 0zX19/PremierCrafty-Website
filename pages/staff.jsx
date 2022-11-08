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
            
<div className="py-4 place-content-center justify-center mx-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-10 lg:mt-0 rounded-lg h-auto w-auto justify-center">
        
{/* Owner */}
                {/* Merta */}
                <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-center border-4 border-sky-500">
                <h2 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Owner</h2>
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-xl font-semibold mt-5 text-white">! ☠ | mer.</p>
                  <a className="text-md font-normal text-indigo-500 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                <div className="flex mt-4 space-x-6 sm:justify-center md:mt-0">
                        <a href="https://instagram.com/premiercrafty/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clip-rule="evenodd" /></svg>
                            <span className="sr-only">Instagram page</span>
                        </a>
                        <a href="https://github.com/andrihermawan1997" className="text-gray-400 hover:text-gray-900 dark:hover:text-white">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" /></svg>
                            <span className="sr-only">GitHub account</span>
                        </a>
                    </div>
                </a>
                {/* akhir Merta */}
{/* Akhir Owner */}


{/* Administrator */}
                {/* HEN HEN */}
                <a href="https://discord.com/users/751662041034522685" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full justify-center border-4 border-sky-500">
                <h2 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Administrator</h2>
                  <img alt="henhen" src="/img/henhen.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Hen Hen</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Head Staff</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hello, I am Hen Public Administration at Premier Crafty.  I am also part of the Design Team .  Nice to work with you.</p>
                  <a target="_blank" rel="norefferer" href="https://www.instagram.com/hennyvincensia/">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-instagram fa-2x text-white`} />
                    Instagram
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/751662041034522685">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-discord fa-2x text-white`} />
                    Discord
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a href="mailto:vincensiaaahenny@gmail.com">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-duotone fa-mailbox fa-2x text-white`} />
                    Gmail
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                </a>
                 {/* akhir HEN HEN */}
{/* Akhir Administrator */}

{/* Developer */}
         {/* Toki */}
            <a href="https://discord.com/users/242969117479403520" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full justify-center border-4 border-sky-500">
                <h2 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Developer</h2>
                  <img alt="toki" src="/img/toki.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">1intan99</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Just a simple person.</p>
                  <a target="_blank" rel="norefferer" href="https://github.com/ameliakiara">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-github fa-2x text-white`} />
                    Github
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/242969117479403520">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-discord fa-2x text-white`} />
                    Discord
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a href="https://discord.gg/CV5WQuWf9G">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-solid fa-briefcase fa-2x text-white`} />
                    Dev Raiden
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                </a>
            {/* akhir Toki */}

        {/* Andri Hermawan */}
        <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full justify-center border-4 border-sky-500">
                <h2 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Developer</h2>
                  <img alt="andri" src="/img/andri.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Andri Hermawan</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Web Developer/Front End Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hi there 👋</p>
                  <a target="_blank" rel="norefferer" href="https://instagram.com/andrih_19/">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-instagram fa-2x text-white`} />
                    Instagram
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/795708124442918913">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-discord fa-2x text-white`} />
                    Discord
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a href="https://github.com/andrihermawan1997">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-github fa-2x text-white`} />
                    Github
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                </a>
            {/* akhir Andri Hermawan */}
{/* Akhir Developer */}

{/* Staff */}
        {/* Awan Amora */}
            <a href="https://discord.com/users/515872234317807617" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full justify-center border-4 border-sky-500">
                <h2 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Staff</h2>
                  <img alt="awan" src="/img/awan2.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Awan Amora</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Media Digital</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> hi everyone im awan, such an honor to be your assistant.</p>
                  <a target="_blank" rel="norefferer" href="https://www.instagram.com/lowkeyfely/">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-instagram fa-2x text-white`} />
                    Instagram
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/515872234317807617">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-discord fa-2x text-white`} />
                    Discord
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a href="mailto:felgun11@gmail.com">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-duotone fa-mailbox fa-2x text-white`} />
                    Email
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                </a>
            {/* akhir Awan Amora */}


        {/* Claraaa */}
            <a href="https://discord.com/users/750393138249465937" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full justify-center border-4 border-sky-500">
                <h2 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Staff</h2>
                  <img alt="clara" src="/img/clara.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Claraaa</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Marketing</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>im Claraa, from Vietnam. Part of Premier Crafty as a marketing staff.</p>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/750393138249465937">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-discord fa-2x text-white`} />
                    Discord
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a href="mailto:claracathrine09@gmail.com">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-duotone fa-mailbox fa-2x text-white`} />
                    Email
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                </a>
        {/* Akhir Claraaa */}
{/* Akhir Staff */}


{/* Graphic Design */}
            {/* Artana Putra */}
            <a href="https://discord.com/users/371163910805520386" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg w-full justify-center border-4 border-sky-500">
                <h2 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Graphic Design</h2>
                  <img alt="artana" src="/img/artana.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Artana Putra</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Designer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Emotions can be described by arts</p>
                  <a target="_blank" rel="norefferer" href="https://www.instagram.com/artanaputra22/">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-instagram fa-2x text-white`} />
                    Instagram
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/371163910805520386">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-brands fa-discord fa-2x text-white`} />
                    Discord
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a href="mailto:testgigan@gmail.com">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <i className={`fa-duotone fa-mailbox fa-2x text-white`} />
                    Email
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                </a>
            {/* Akhir Artana Putra */}
{/* Akhir Graphic Design */}
            </div>
        </div>
    </>
  )
  }
