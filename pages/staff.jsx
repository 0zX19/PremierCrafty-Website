import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
import Tippy from '@tippyjs/react';

export default function Staff() {
  return (
    <>
    <div className="py-10"></div>
            <h1 className="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">Staff & Teams</h1>
              <div className="flex justify-center mx-auto mt-6">
                <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
                <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
                <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
            </div>
            <p class="font-semibold max-w-2xl mx-auto mt-6 text-center text-white dark:text-gray-300 animate-flip-up animate-once animate-ease-in animate-normal">
            These are our staff and developers who work hard in their respective fields
            </p>
            <div className="py-20"/>
<section class="bg-gray-600 dark:bg-gray-600 rounded-t-lg py-20">
    <div class="container px-6 py-10 mx-auto">
        <h1 class="text-2xl font-semibold text-center text-gray-700 capitalize lg:text-3xl dark:text-white">Our Executive Developer</h1>
        <div className="flex justify-center mx-auto mt-6">
                <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
                <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
                <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
            </div>
        <div class="grid grid-cols-1 gap-8 mt-8 xl:mt-16 md:grid-cols-2 xl:grid-cols-3">
            <div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
			<img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/merta.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">! ☠ | mer.</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">IT Support</p>

                <div class="flex items-center justify-center p-3 space-x-3">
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

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Back-End Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3">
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

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Front-End Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3">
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
                <img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/key.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">ninjaswf</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Back-End Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3">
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
			<div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
                <img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/el.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">ElZestia</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Back-End Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3">
                <a target="_blank" rel="norefferer" href="https://github.com/ElZestia" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                </div>

            </div>

			<div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
                <img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/bukanpausorca.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">bukanpausorca</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Back-End Developer</p>

                <div class="flex items-center justify-center p-3 space-x-3">
                <a target="_blank" rel="norefferer" href=" https://twitter.com/ibalkocak_" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/twitter item.png" className={`w-6 h-6 bg-no-repeat transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://github.com/MomoPi-Dark" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/github@512px.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                    
                </a>
                </div>
            </div>
        </div>
    </div>
</section>
<section className="bg-gray-600 dark:bg-gray-600 rounded-b-lg py-20">
	<div className="container px-6 py-10 mx-auto">
	<h1 class="text-2xl font-semibold text-center text-gray-700 capitalize lg:text-3xl dark:text-white">Our Executive Staff</h1>
    <div className="flex justify-center mx-auto mt-6">
                <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
                <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
                <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
            </div>
		<div className="grid grid-cols-1 gap-8 mt-8 xl:mt-16 md:grid-cols-2 xl:grid-cols-4">
        {/* Almera */}
		<div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
			<img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/almera.png" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">Almera</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Designer</p>

                <div class="flex items-center justify-center p-3 space-x-3">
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
            {/* Claraaa */}
			<div class="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-blue-600 dark:border-gray-700 dark:hover:border-transparent">
			<img class="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src="/img/clara.jpg" alt=""/>

                <h1 class="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white group-hover:text-white">Claraaa</h1>

                <p class="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">Marketing</p>

                <div class="flex items-center justify-center p-3 space-x-3">
                <a target="_blank" rel="norefferer" href="mailto:claracathrine09@gmail.com" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/gmail.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/750393138249465937" className="text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-lg transition-all ease-out duration-300">
                    <img src="/img/discord.png" className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white`} />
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
