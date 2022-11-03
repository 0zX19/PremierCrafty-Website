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


<div  className='py-4'/>

<div className="max-w-sm bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700">
    <a href="#">
        <img className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg place-items-center hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly hover:place-content-center border-4 border-sky-500rounded-t-lg" src="/img/merta.png" alt="merta"/>
    </a>
    <div className="p-5">
        <a>
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">! ☠ | mer.</h5>
        </a>
        <a className="text-md font-normal text-indigo-500 h-24">IT Support</a>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 overflow-small" style={{ "overflow": 'auto' }}>Hi people.
                  I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                  <a href="https://discord.com/users/294048373969911819" className={`fa-brands items-start fa-discord m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                  <a href="https://github.com/mertaperdana" className={`fa-brands fa-github items-start m-8 fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                  <a href="https://discord.gg/CV5WQuWf9G" className={`fa-solid fa-briefcase items-start m-8 fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
    </div>
</div>



<div className="py-4 grid place-items-center text-left h-screnn">
 <div className="py-4"/>
 <h2 className="place-items-start text-xl text-2xl text-left text-amber-400 p-5 py-4">Owner</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center place-items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly hover:place-content-center place-items-center ease-out duration-300">
                {/* Merta */}
                <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg place-items-center hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly hover:place-content-center border-4 border-sky-500">
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-xl font-semibold mt-5 text-white">! ☠ | mer.</p>
                  <a className="text-md font-normal text-indigo-500 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
                  I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                  <a href="https://discord.com/users/294048373969911819" className={`fa-brands items-start fa-discord m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                  <a href="https://github.com/mertaperdana" className={`fa-brands fa-github items-start m-8 fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                  <a href="https://discord.gg/CV5WQuWf9G" className={`fa-solid fa-briefcase items-start m-8 fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
                </a>
                {/* akhir Merta */}


                {/* Hen Hen */}
                <a href="https://discord.com/users/751662041034522685" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl place-items-center transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                <img alt="henhen" src="/img/henhen.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Hen Hen</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Head Staff</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hello, I am Hen Public Administration at Premier Crafty.  I am also part of the Design Team .  Nice to work with you.</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                <a href="https://www.instagram.com/hennyvincensia/" className={`fa-brands fa-instagram m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://discord.com/users/751662041034522685" className={`fa-brands fa-discord m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://discord.gg/CV5WQuWf9G" className={`fa-duotone fa-mailbox m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
                </a>
                {/* akhir Hen Hen */}
            </div>
        </div>

{/* Developer */}
<div className="py-4 place-items-center h-screnn grid justify-items-center justify-self-center">
     <div className="py-4"/>
     <h2 className="place-items-start text-xl text-2xl text-left text-amber-400 p-5 py-4">Developer</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center place-items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly hover:place-content-center place-items-center ease-out duration-300">
                {/* 1intan99 */}
                <a href="https://discord.com/users/242969117479403520" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl place-items-center transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                <img alt="henhen" src="/img/toki.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">1intan99</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Just a simple person.</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                <a href="https://discord.com/users/242969117479403520" className={`fa-brands fa-discord fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://github.com/ameliakiara" className={`fa-brands fa-github m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://discord.gg/CV5WQuWf9G" className={`fa-duotone fa-mailbox m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
                </a>
                {/* akhir 1intan99 */}

            {/* Andri Hermawan */}
            <a href="https://discord.com/users/795708124442918913" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl place-items-center transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                <img alt="Andri Hermawan" src="/img/andri.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Andri Hermawan</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Web Developer/Front End Developer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hi there 👋</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                <a href="https://instagram.com/andrih_19/" className={`fa-brands fa-instagram m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://github.com/andrihermawan1997" className={`fa-brands fa-github m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://discord.com/users/795708124442918913" className={`fa-brands fa-discord m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
                </a>
                {/* akhir Andri Hermawan */}
            </div>
          <div className="py-4"/>
          {/*  Staff  */}
          <h2 className="place-items-start text-xl text-2xl text-left text-amber-400 p-5 py-4">Staff</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center place-items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly hover:place-content-center place-items-center ease-out duration-300">
            {/* Awan Amora*/}
            <a href="https://discord.com/users/515872234317807617" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl place-items-center transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                <img alt="awan" src="/img/awan.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Awan Amora</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Media Digital</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>hi everyone im awan, such an honor to be your assistant.</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                <a href="https://discord.com/users/515872234317807617" className={`fa-brands fa-discord m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://www.instagram.com/lowkeyfely/" className={`fa-brands fa-instagram m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://felgun11@gmail.com" className={`fa-duotone fa-mailbox m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
                </a>
                 {/* akhir Awan Amora*/}

             {/* Claraaa */}
              <a href="https://discord.com/users/750393138249465937" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl place-items-center transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                <img alt="Claraaa" src="/img/clara.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Claraaa</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Marketing</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>im Claraa, from Vietnam. Part of Premier Crafty as a marketing staff.</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                <a href="https://laracathrine09@gmail.com" className={`fa-duotone fa-mailbox m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://discord.com/users/750393138249465937" className={`fa-brands fa-discord m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
                </a>
                {/* akhir Claraaa */}
            </div>
        </div>
        
        <div className="py-4 grid place-items-center h-screnn">
      <div className="py-4"/>
      <h2 className="place-items-start text-xl text-2xl text-left text-amber-400 p-5 py-4">Graphic Design</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center place-items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly hover:place-content-center place-items-center ease-out duration-300">
                {/* Artana Putra */}
                <a href="https://discord.com/users/371163910805520386" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg place-items-center hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly hover:place-content-center border-4 border-sky-500">
                  <img alt="Artana Putra" src="/img/artana.jpg" width="1024" className="rounded-lg" height="512" />
                  <p className="text-xl font-semibold mt-5 text-white">Artana Putra</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Designer</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Emotions can be described by arts </p>
            <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
            <a href="https://discord.com/users/371163910805520386" className={`fa-brands items-start fa-discord m-8 fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
            <a href="https://www.instagram.com/artanaputra22/" className={`fa-brands fa-instagram items-start m-8 fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
            <a href="https://testgigan@gmail.com" className={`fa-duotone fa-mailbox items-start m-8 fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
			</div>
                </a>
                {/* akhir Artana Putra */}
            </div>
        </div>
{/* akhir Developer */}

    </>
  )
  }
