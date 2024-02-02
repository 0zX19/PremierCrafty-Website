import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
import Tippy from '@tippyjs/react';

export default function Staff() {
  return (
    <>
    <div className="py-10"></div>
        <div className="w-full my-10">
        <div className="md:flex w-full justify-center">
            <img width="500" src="/img/bck3.png" />
        </div>
            <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                Staff & Teams
            </h1>
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
<div className="py-4 place-content-center">
<div className="py-4"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-10 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg h-auto justify-evenly place-content-center ease-out duration-300">
        
{/* Owner */}
                {/* Merta */}
                <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Owner</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">! ☠ | mer.</h2>
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">IT Support</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="https://discord.gg/CV5WQuWf9G" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-solid fa-briefcase fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-discord fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/mertaperdana" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-github fa-2x text-white animate-goyang`}/>
                </a>
			</div>
                </a>
                {/* akhir Merta */}
{/* Akhir Owner */}

{/* Developer */}
         {/* Toki */}
            <a href="https://discord.com/users/242969117479403520" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">
                    Developer
                </h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">1intan99</h2>
                  <img alt="toki" src="/img/lintang.png" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Bot Discord Developer</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Just a simple person.</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/242969117479403520" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-discord fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/ameliakiara" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-github fa-2x text-white animate-goyang`}/>
                </a>
			</div>
                </a>
            {/* akhir Toki */}

        {/* Andri Hermawan */}
        <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Developer</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">Λndri Hermawan</h2>
                  <img alt="andri" src="/img/andri.png" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Web Developer/Discord Bot Developer</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hi there 👋</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/795708124442918913" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-discord fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/0zX19" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-github fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://instagram.com/andrih_19/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-instagram fa-2x text-white animate-goyang`}/>
                </a>
			</div>
                </a>
            {/* akhir Andri Hermawan */}


            {/* ninjaswf */}
            <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Developer</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">ninjaswf</h2>
                  <img alt="andri" src="/img/key.png" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Bot Discord Developer</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Heyy im keyy, from indonesia, If you spend your whole life waiting for the storm, you’ll never enjoy the sunshine.</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/332879996383264768" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-discord fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/Keyyskuy" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-github fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://www.instagram.com/spookyyend/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-instagram fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="mailto:2021.shoob@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-duotone fa-mailbox fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://www.youtube.com/@SpookyyEnd" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-youtube fa-2x text-white animate-goyang`}/>
                </a>
			</div>
                </a>
            {/* akhir ninjaswf */}
{/* Akhir Developer */}

{/* Staff */}
        {/* Awan Amora */}
            <a href="https://discord.com/users/515872234317807617" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Staff</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">Awan Amora</h2>
                  <img alt="awan" src="/img/awan2.jpg" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Media Digital</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> hi everyone im awan, such an honor to be your assistant.</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="mailto:felgun11@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-duotone fa-mailbox fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/515872234317807617" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-discord fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://www.instagram.com/lowkeyfely/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-instagram fa-2x text-white animate-goyang`}/>
                </a>
			</div>
                </a>
            {/* akhir Awan Amora */}


        {/* Claraaa */}
            <a href="https://discord.com/users/750393138249465937" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Staff</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">Claraaa</h2>
                  <img alt="clara" src="/img/clara.jpg" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Marketing</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>im Claraa, from Vietnam. Part of Premier Crafty as a marketing staff.</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="mailto:claracathrine09@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-duotone fa-mailbox fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/750393138249465937" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-discord fa-2x text-white animate-goyang`}/>
                </a>
			</div>
                </a>
        {/* Akhir Claraaa */}


        {/* ElZestia */}
                <a href="https://discord.com/users/497336267252432897" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Developer</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">ElZestia</h2>
                  <img alt="clara" src="/img/el.png" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Web Developer/Bot Discord Developer</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Yes</p>
                {/* <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="https://github.com/ElZestia" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-github fa-2x text-white animate-goyang`}/>
                </a>
			</div> */}
                </a>
        {/* Akhir ElZestia */}

                {/* Almera */}
                <a href="https://discord.com/users/955101736245264425" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Staff</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">Almera</h2>
                  <img alt="clara" src="/img/almera.png" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Designer</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hi! Im Almeera, freelance design and part of Premier Crafty Crew. If you need VA/VO or dubber, you can contact me by clicking button bellows. I'm active in sosial media, mostly IG and Discord.</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href="mailto:chaca.roissa@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-duotone fa-mailbox fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/955101736245264425" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-discord fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href=" https://www.instagram.com/cha.reine" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-instagram fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href=" https://www.instagram.com/cha.reine" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-tiktok fa-2x text-white animate-goyang`}/>
                </a>
			</div>
                </a>
        {/* Akhir Almera */}

        
                {/* bukanpausorca */}
                <a href="https://discord.com/users/735195431927021728" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg shadow-blue-500 hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center">
                <h5 className="mt-1 leading-tight text-2xl text-indigo-500 hover:underline text-center">Developer</h5>
                <h2 className="mt-1 text-2xl font-semibold text-white hover:underline text-center">bukanpausorca</h2>
                  <img alt="clara" src="/img/bukanpausorca.png" width="1024" className="rounded-lg transition duration-700 ease-in-out" height="512" />
                  <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mt-5">Bot Discord Developer</div>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Just think of life as a game. You don't need to win, the important thing is to have fun.</p>
                <div class="mt-6 pr-4 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-evenly">
                <a target="_blank" rel="norefferer" href=" https://twitter.com/ibalkocak_" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-twitter fa-2x text-white animate-goyang`}/>
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/MomoPi-Dark" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <i className={`cursor-pointer fa-brands fa-github fa-2x text-white animate-goyang`}/>
                </a>
                </div>
                </a>
        {/* Akhir bukanpausorca */}
{/* Akhir Staff */}
            </div>
        </div>
        <div className="py-10"></div>
    </>
  )
  }
