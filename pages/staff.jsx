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

<div className="grid place-items-center h-screnn">
    <div className="rounded-3xl p-6 w-[450px] text-white h-[250px] bg-[#050505]">
      <div className="flex justify-between items-center">
          <img src="/img/merta.png" className="w-20 h-20"/>
          <div>
              <div className="grid">
                <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                  <a href="https://discord.com/users/294048373969911819" className={`fa-brands items-start fa-discord fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                  <a href="https://github.com/mertaperdana" className={`fa-brands fa-instagram items-start fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                  <a href="https://discord.gg/CV5WQuWf9G" className={`fa-solid fa-briefcase items-start fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
			          </div>
              </div>
          </div>
      </div>
    </div>
</div>

<div className="py-4 grid place-items-center h-screnn">
 <div className="py-4"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto justify-evenly hover:place-content-center place-items-center ease-out duration-300">
                {/* Merta */}
                <a href="https://discord.com/users/294048373969911819" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly hover:place-content-center border-4 border-sky-500">
                <h2 className="place-items-start text-xl text-2xl text-center text-amber-400 p-5 py-4">Owner</h2>
                  <img alt="Merta" src="/img/merta.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-xl font-semibold mt-5 text-white">! ☠ | mer.</p>
                  <a className="text-md font-normal text-indigo-500 h-24">IT Support</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}> Hi people.
                  I am mer. Founder of <a className="text-blue" href="https://discord.gg/CV5WQuWf9G">Premier Crafty</a> and engineer of any discord servers. I am using discord since 2016 and start to be a server engineer since 2018. Currently starting a shop for custom discord bot, server engineer, etc. You can join our official server to check more details of us ❤</p>
            <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
            <a href="https://discord.com/users/294048373969911819" className={`fa-brands items-start fa-discord fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
            <a href="https://github.com/mertaperdana" className={`fa-brands fa-instagram items-start fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
            <a href="https://discord.gg/CV5WQuWf9G" className={`fa-solid fa-briefcase items-start fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
			</div>
                </a>
                {/* akhir Merta */}
            </div>
        </div>

<div className="py-4 place-content-center">
     <div className="py-4"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 w-full gap-4 items-center justify-items-center lg:items-start mt-5 lg:mt-0 w-full rounded-lg w-full h-auto">
                {/* Hen Hen */}
                <a href="https://discord.com/users/751662041034522685" target="_blank" rel="noreferrer" className="bg-neutral-800/10 p-4 hover:bg-neutral-800/20 shadow-lg hover:shadow-xl transition-all duration-200  rounded-lg w-full justify-evenly place-content-center border-4 border-sky-500">
                <h2 className="place-items-start text-xl text-2xl text-center text-amber-400 p-5 py-4">Administrator</h2>
                <img alt="henhen" src="/img/henhen.png" width="1024" className="rounded-lg" height="512" />
                  <p className="text-white text-xl font-semibold mt-5">Hen Hen</p>
                  <a className="text-md font-normal text-indigo-500 h-24">Head Staff</a>
                  <p className="text-md font-normal text-white/90 h-24 overflow-small" style={{ "overflow": 'auto' }}>Hello, I am Hen Public Administration at Premier Crafty.  I am also part of the Design Team .  Nice to work with you.</p>
                  <div class="mt-6 pb-16 lg:pb-0 w-4/5 lg:w-full mx-auto flex flex-wrap items-center justify-between">
                <a href="https://discord.com/users/294048373969911819" className={`fa-brands items-start fa-discord fa-2x h-7 ease-out fill-current text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://github.com/mertaperdana" className={`fa-brands fa-instagram items-start fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                <a href="https://discord.gg/CV5WQuWf9G" className={`fa-solid fa-briefcase items-start fa-2x h-7 fill-current ease-out text-gray-600 hover:text-sky-800 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300`}/>
                </div>
                </a>
                {/* akhir Hen Hen */}
            </div>
        </div>

    </>
  )
  }
