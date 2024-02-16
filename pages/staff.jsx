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
            <img width="600" src="/img/bck3.png" />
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
        <section className="py-6">
	<div className="container flex flex-col items-center justify-center p-4 mx-auto sm:p-10">
		<div className="flex flex-row flex-wrap-reverse justify-center mt-8">
         {/* bukanpausorca */}
        <div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/bukanpausorca.png" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">bukanpausorca</p>
					<p>Developer</p>
				</div>
				<div className="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href=" https://twitter.com/ibalkocak_" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/x new.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/MomoPi-Dark" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
				</div>
			</div>
        {/* Almera */}
        <div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/almera.png" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">Almera</p>
					<p>Designer</p>
				</div>
				<div className="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="mailto:chaca.roissa@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/gmail.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/955101736245264425" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href=" https://www.instagram.com/cha.reine" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/instagram.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href=" https://www.tiktok.com/@_lovelyal" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/tiktok.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
				</div>
			</div>
            {/* ElZestia */}
			<div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/el.png" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">ElZestia</p>
					<p>Developer</p>
				</div>
			</div>
            {/* Claraaa */}
			<div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/clara.jpg" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">Claraaa</p>
					<p>Marketing</p>
				</div>
				<div className="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="mailto:claracathrine09@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/gmail.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/750393138249465937" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
				</div>
			</div>
            {/* ninjaswf */}
			{/* <div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/key.png" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">ninjaswf</p>
					<p>Developer</p>
				</div>
				<div className="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/332879996383264768" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/Keyyskuy" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://www.instagram.com/spookyyend/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/instagram.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="mailto:2021.shoob@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/gmail.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://www.youtube.com/@SpookyyEnd" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/youtube.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
				</div>
			</div> */}
        {/* Andri Hermawan */}
			{/* <div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/andri.png" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">Λndri Hermawan</p>
					<p>Developer</p>
				</div>
				<div className="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/795708124442918913" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/0zX19" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://instagram.com/andrih_19/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/instagram.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
				</div>
			</div> */}
            {/* Toki */}
			{/* <div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/lintang.png" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">1intan99</p>
					<p>Developer</p>
				</div>
				<div className="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/242969117479403520" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/ameliakiara" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
				</div>
			</div> */}
             {/* Merta */}
			{/* <div className="flex flex-col justify-center w-full px-8 mx-6 my-12 text-center rounded-md md:w-96 lg:w-80 xl:w-64 dark:bg-gray-100 dark:text-gray-800">
				<img alt="" className="self-center flex-shrink-0 w-24 h-24 -mt-12 bg-center bg-cover rounded-full dark:bg-gray-500" src="/img/merta.png" />
				<div className="flex-1 my-4">
					<p className="text-xl font-semibold leadi">! ☠ | mer.</p>
					<p>IT Support</p>
				</div>
				<div className="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/mertaperdana" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/instagram.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
				</div>
			</div> */}
		</div>
	</div>
</section>
<section class="bg-white dark:bg-gray-900">
    <div class="container px-6 py-10 mx-auto">
        <h1 class="text-2xl font-semibold text-center text-gray-800 capitalize lg:text-3xl dark:text-white">Our Executive Developer</h1>
        <div class="grid grid-cols-1 gap-8 mt-8 xl:mt-16 md:grid-cols-2 xl:grid-cols-4">
            <div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
			<img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/merta.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">! ☠ | mer.</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">IT Support</p>

                <div class="flex items-center justify-center p-3 space-x-3 border-t-2">
				<a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/mertaperdana" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/instagram.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                </div>
            </div>

            <div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
			<img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/lintang.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">1intan99</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3 border-t-2">
				<a target="_blank" rel="norefferer" href="https://discord.com/users/242969117479403520" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/ameliakiara" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                </div>
            </div>

            <div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
                <img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/andri.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">Λndri Hermawan</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/795708124442918913" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/0zX19" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://instagram.com/andrih_19/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/instagram.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                </div>
            </div>

            <div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
                <img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">ninjaswf</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3 border-t-2">
                <a target="_blank" rel="norefferer" href="https://discord.com/users/332879996383264768" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/Keyyskuy" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://www.instagram.com/spookyyend/" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/instagram.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="mailto:2021.shoob@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/gmail.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://www.youtube.com/@SpookyyEnd" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/youtube.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                </div>
            </div>
        </div>
    </div>
</section>
        <div className="py-10"></div>
    </>
  )
  }
