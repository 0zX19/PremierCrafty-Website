import React from "react";
import Image from "next/image";
import Link from "next/link";
import Tippy from '@tippyjs/react';
import { BsDiscord   } from "react-icons/bs";

export default function About() {
  return (
    <>
    <div className="py-20"/>
      <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
    <div>
           <div className="py-20 mt-8 max-w-3xl mx-auto">
           <div className="w-full my-11">
            <div class="w-full justify-center md:flex">
            <img width="500" className="rounded-lg" src="/img/hosting.png" />
              </div>
            </div>
            <h1 className="animateHeader text-4xl font-extrabold underline underline-offset-8 decoration-sky-500 text-center text-white">
              <i className={"text-amber-400 mr-2"}/> Hosting Bot
              </h1>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 w-full gap-10 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg h-auto justify-evenly place-content-center ease-out duration-300">
            {/* Public Bot */}
            <div className="max-w-lg bg-neutral-800/10 hover:bg-neutral-800/20  rounded overflow-hidden shadow-lg w-full">
              <div className="px-6 py-4">
                <h3 className="text-indigo-500 font-bold text-xl text-center mb-2">Public Bot</h3>
                <p className="text-white text-base text-center">
                    ⏰ <a className="font-semibold text-lg">Rp50.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/bln</a>
                    <br/>
                    ⏰ <a className="font-semibold text-lg">Rp100.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/2 bln</a>
                    </p>
              </div>
              <div className="px-6 pt-4 pb-2">
              <a target="_blank" rel="norefferer" href="https://discord.gg/GYNcxGSQ4B">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <BsDiscord  className="mr-3"/>
                    Get Started
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
              </div>
            </div>
            {/* Akhir Public Bot */}

          {/* Private Bot */}
            <div className="max-w-lg bg-neutral-800/10 hover:bg-neutral-800/20  rounded overflow-hidden shadow-lg w-full">
              <div className="px-6 py-4">
              <h3 className="text-indigo-500 font-bold text-xl text-center mb-2">Private Bot</h3>
                <p className="text-white text-base text-center">
                    ⏰ <a className="font-semibold text-lg">Rp35.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/bln</a>
                    <br/>
                    ⏰ <a className="font-semibold text-lg">Rp60.000</a><a className="text-sm text-gray-400 dark:text-gray-400 font-semibold">/2 bln</a>
                    </p>
              </div>
              <div className="px-6 pt-4 pb-2">
              <a target="_blank" rel="norefferer" href="https://discord.gg/GYNcxGSQ4B">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center transition-all duration-200 px-4 py-2 items-center">
                    <BsDiscord  className="mr-3"/>
                    Get Started
                    <svg aria-hidden="true" class="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
              </div>
            </div>
            </div>
            </div>
            <div className="py-20 mt-20"></div>
            <div>
           <div className="py-20 mt-8 max-w-3xl mx-auto">
           <div className="w-full my-11">
            <div class="w-full justify-center md:flex">
            <img width="500" className="rounded-lg" src="/img/keranjang2.png" />
              </div>
            </div>
            <h1 className="animateHeader text-4xl font-extrabold underline underline-offset-8 decoration-sky-500 text-center text-white">
              <i className={"text-amber-400 mr-2"}/> Shop Showcase
              </h1>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-3 w-full gap-10 items-center justify-items-center lg:items-start mt-5 lg:mt-0 rounded-lg h-auto justify-evenly place-content-center ease-out duration-300">
            {/* productserverbuilder */}

            <div className="relative flex flex-col text-gray-700 bg-white shadow-md bg-clip-border rounded-xl w-90">
              <div className="relative mx-4 mt-4 overflow-hidden drop-shadow-xl text-gray-700 bg-white bg-clip-border rounded-xl h-90">
                <img
                  src="/img/productserverbuilder.jpg"
                  alt="card-image" className="object-cover w-full h-full" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                  BUILDER SERVER DISCORD / PEMBUATAN SERVER DISCORD
                  </p>
                  {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
                </div>
                <p className="leading-loose block font-sans text-sm tex-left antialiased font-normal leading-normal text-gray-700 opacity-75">
            ᴥ 𝗦𝗧𝗔𝗡𝗗𝗔𝗥𝗗
            ✿ 𝘉𝘶𝘪𝘭𝘥
            ✿ 𝘉𝘰𝘵 𝘐𝘯𝘷𝘪𝘵𝘦

            ᴥ 𝗕𝗨𝗡𝗗𝗟𝗘
            ✿ 𝘉𝘶𝘪𝘭𝘥
            ✿ 𝘙𝘰𝘭𝘦
            ✿ 𝘗𝘦𝘳𝘮𝘪𝘴𝘴𝘪𝘰𝘯
            ✿ 𝘉𝘰𝘵 𝘪𝘯𝘷𝘪𝘵𝘦
            ✿ 𝘚𝘦𝘵𝘶𝘱
            ➜ 𝘏𝘢𝘳𝘨𝘢 𝘪𝘯𝘪 𝗧𝗜𝗗𝗔𝗞 𝗧𝗘𝗥𝗠𝗔𝗦𝗨𝗞 𝘊𝘶𝘴𝘵𝘰𝘮 𝘥𝘪𝘭𝘶𝘢𝘳 𝘓𝘪𝘴𝘵 𝘬𝘢𝘮𝘪.
                </p>
              </div>
              <div className="p-6 pt-0">
                <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-white align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:shadow-gray-900/20 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
                  type="button">
                  Add to Cart
                </button>
                </a>
              </div>
            </div>
            {/* Akhir productserverbuilder */}

          {/* WELCOMER BOT */}
          <div className="relative flex flex-col text-gray-700 bg-white shadow-md bg-clip-border rounded-xl w-90">
              <div className="relative mx-4 mt-4 overflow-hidden drop-shadow-xl text-gray-700 bg-white bg-clip-border rounded-xl h-90">
                <img
                  src="/img/welcomeimage.jpg"
                  alt="card-image" className="object-cover w-full h-full" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                  DISCORD WELCOMER BOT
                  </p>
                  {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
                </div>
                <p className="leading-loose block font-sans text-sm tex-left antialiased font-normal leading-normal text-gray-700 opacity-75">
                ➜ 𝘉𝘰𝘵 𝘪𝘯𝘪 𝘣𝘦𝘳𝘧𝘶𝘯𝘨𝘴𝘪 𝘶𝘯𝘵𝘶𝘬 𝘮𝘦𝘯𝘨𝘦𝘵𝘢𝘩𝘶𝘪 𝘮𝘦𝘮𝘣𝘦𝘳 𝘺𝘢𝘯𝘨 𝘣𝘢𝘳𝘶 𝘴𝘢𝘫𝘢 𝘫𝘰𝘪𝘯 𝘥𝘪 𝘴𝘦𝘳𝘷𝘦𝘳 𝘬𝘢𝘭𝘪𝘢𝘯 .
                ➜ 𝘛𝘺𝘱𝘦 𝘉𝘰𝘵 𝘞𝘦𝘭𝘤𝘰𝘮𝘦𝘳 :
                ¹ 𝙸𝚖𝚊𝚐𝚎
                ² 𝙼𝚎𝚜𝚜𝚊𝚐𝚎
                </p>
              </div>
              <div className="p-6 pt-0">
                <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-white align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:shadow-gray-900/20 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
                  type="button">
                  Add to Cart
                </button>
                </a>
              </div>
            </div>
             {/* Akhir WELCOMER BOT */}

          {/* INVITE TRACKER BOT */}
          <div className="relative flex flex-col text-gray-700 bg-white shadow-md bg-clip-border rounded-xl w-90">
              <div className="relative mx-4 mt-4 overflow-hidden drop-shadow-xl text-gray-700 bg-white bg-clip-border rounded-xl h-90">
                <img
                  src="/img/invitetracker.jpg"
                  alt="card-image" className="object-cover w-full h-full" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                  DISCORD INVITE TRACKER BOT
                  </p>
                  {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
                </div>
                <p className="leading-loose block font-sans text-sm tex-left antialiased font-normal leading-normal text-gray-700 opacity-75">
                ➜ 𝘊𝘰𝘮𝘮𝘢𝘯𝘥 𝘓𝘪𝘴𝘵 : 𝙇𝙚𝙖𝙙𝙚𝙧𝙗𝙤𝙖𝙧𝙙 , 𝙎𝙩𝙖𝙩𝙨 , 𝙄𝙣𝙫𝙞𝙩𝙚 𝙇𝙞𝙨𝙩 , 𝙍𝙚𝙨𝙚𝙩.
                ➜ 𝘉𝘰𝘵 𝘪𝘯𝘪 𝘣𝘦𝘳𝘧𝘶𝘯𝘨𝘴𝘪 𝘶𝘯𝘵𝘶𝘬 𝘮𝘦𝘯𝘨𝘩𝘪𝘵𝘶𝘯𝘨 𝘣𝘦𝘳𝘢𝘱𝘢 𝘣𝘢𝘯𝘺𝘢𝘬 𝘮𝘦𝘮𝘣𝘦𝘳 𝘺𝘢𝘯𝘨 𝘮𝘦𝘮𝘣𝘢𝘸𝘢 𝘵𝘦𝘮𝘢𝘯𝘯𝘺𝘢 𝘶𝘯𝘵𝘶𝘬 𝘫𝘰𝘪𝘯 𝘬𝘦 𝘴𝘦𝘳𝘷𝘦𝘳 𝘵𝘦𝘳𝘴𝘦𝘣𝘶𝘵. 𝘉𝘪𝘢𝘴𝘢𝘯𝘺𝘢 𝘥𝘪𝘨𝘶𝘯𝘢𝘬𝘢𝘯 𝘶𝘯𝘵𝘶𝘬 𝘮𝘦𝘭𝘢𝘬𝘶𝘬𝘢𝘯 𝘨𝘪𝘷𝘦𝘢𝘸𝘢𝘺 𝘪𝘯𝘷𝘪𝘵𝘦 𝘮𝘦𝘮𝘣𝘦𝘳 , 𝘥𝘦𝘯𝘨𝘢𝘯 𝘓𝘦𝘢𝘥𝘦𝘳𝘣𝘰𝘢𝘳𝘥 𝘥𝘢𝘱𝘢𝘵 𝘮𝘦𝘮𝘶𝘥𝘢𝘩𝘬𝘢𝘯 𝘮𝘦𝘯𝘨𝘦𝘵𝘢𝘩𝘶𝘪 𝘴𝘪𝘢𝘱𝘢 𝘱𝘦𝘮𝘦𝘯𝘢𝘯𝘨𝘯𝘺𝘢 .
                </p>
              </div>
              <div className="p-6 pt-0">
                <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-white align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:shadow-gray-900/20 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
                  type="button">
                  Add to Cart
                </button>
                </a>
              </div>
            </div>
             {/* Akhir INVITE TRACKER BOT */}


                       {/* DISCORD LEVELING BOT*/}
          <div className="relative flex flex-col text-gray-700 bg-white shadow-md bg-clip-border rounded-xl w-90">
              <div className="relative mx-4 mt-4 overflow-hidden drop-shadow-xl text-gray-700 bg-white bg-clip-border rounded-xl h-90">
                <img
                  src="/img/levelingbot.jpg"
                  alt="card-image" className="object-cover w-full h-full" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                  DISCORD LEVELING BOT
                  </p>
                  {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
                </div>
                <p className="leading-loose block font-sans text-sm tex-left antialiased font-normal leading-normal text-gray-700 opacity-75">
                ➜ 𝘉𝘰𝘵 𝘓𝘦𝘷𝘦𝘭 / 𝘙𝘢𝘯𝘬 𝘬𝘩𝘶𝘴𝘶𝘴 𝘋𝘪𝘴𝘤𝘰𝘳𝘥.
                ➜ 𝘉𝘰𝘵 𝘪𝘯𝘪 𝘣𝘦𝘳𝘧𝘶𝘯𝘨𝘴𝘪 𝘶𝘯𝘵𝘶𝘬 𝘮𝘦𝘯𝘨𝘩𝘪𝘵𝘶𝘯𝘨 𝘣𝘢𝘯𝘺𝘢𝘬𝘯𝘺𝘢 𝘛𝘦𝘹𝘵 𝘺𝘢𝘯𝘨 𝘮𝘦𝘮𝘣𝘦𝘳 𝘛𝘺𝘱𝘪𝘯𝘨 & 𝘓𝘢𝘮𝘢𝘯𝘺𝘢 𝘮𝘦𝘮𝘣𝘦𝘳 𝘝𝘰𝘪𝘤𝘦.
                ➜ 𝘊𝘰𝘮𝘮𝘢𝘯𝘥 𝘓𝘪𝘴𝘵 : 𝙍𝙚𝙜𝙞𝙨𝙩𝙚𝙧 , 𝙍𝙖𝙣𝙠 𝙋𝙧𝙤𝙛𝙞𝙡𝙚 , 𝙑𝙤𝙞𝙘𝙚 𝙇𝙚𝙖𝙙𝙚𝙧𝙗𝙤𝙖𝙧𝙙 , 𝙏𝙚𝙭𝙩 𝙇𝙚𝙖𝙙𝙚𝙧𝙗𝙤𝙖𝙧𝙙 , 𝙍𝙖𝙣𝙠 𝙇𝙚𝙖𝙙𝙚𝙧𝙗𝙤𝙖𝙧𝙙 , 𝙍𝙚𝙨𝙚𝙩 𝙍𝙖𝙣𝙠.
                </p>
              </div>
              <div className="p-6 pt-0">
                <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-white align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:shadow-gray-900/20 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
                  type="button">
                  Add to Cart
                </button>
                </a>
              </div>
            </div>
             {/* Akhir DISCORD LEVELING BOT*/}

              {/* DISCORD BOT OWO*/}
          <div className="relative flex flex-col text-gray-700 bg-white shadow-md bg-clip-border rounded-xl w-90">
              <div className="relative mx-4 mt-4 overflow-hidden drop-shadow-xl text-gray-700 bg-white bg-clip-border rounded-xl h-90">
                <img
                  src="/img/owocash.jpg"
                  alt="card-image" className="object-cover w-full h-full" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                  DISCORD BOT OWO - Cowoncy / Owokes / Owocash
                  </p>
                  {/* <p className="block font-sans text-base antialiased font-medium leading-relaxed text-blue-gray-900">
                    $95.00
                  </p> */}
                </div>
                <p className="overscroll-contain leading-loose block font-sans text-sm tex-left antialiased font-normal leading-normal text-gray-700 opacity-75">
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
𝗢𝗪𝗢 / 𝗖𝗢𝗪𝗢𝗡𝗖𝗬 / 𝗢𝗪𝗢𝗖𝗔𝗦𝗛 𝗗𝗜𝗦𝗖𝗢𝗥𝗗
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
𝘔𝘢𝘵𝘢 𝘶𝘢𝘯𝘨 𝘽𝙊𝙏 𝙊𝙒𝙊 𝘿𝙄𝙎𝘾𝙊𝙍𝘿 , 𝘥𝘪𝘱𝘦𝘳𝘨𝘶𝘯𝘢𝘬𝘢𝘯 𝘶𝘯𝘵𝘶𝘬 𝘮𝘦𝘯𝘨𝘶𝘱𝘨𝘳𝘢𝘥𝘦 / 𝘣𝘦𝘳𝘣𝘶𝘳𝘶 𝘩𝘦𝘸𝘢𝘯 𝘥𝘦𝘯𝘨𝘢𝘯 𝘳𝘢𝘯𝘬 𝘵𝘦𝘳𝘢𝘵𝘢𝘴 & 𝘵𝘦𝘳𝘣𝘢𝘪𝘬.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
𝗦𝗜𝗦𝗧𝗘𝗠 𝗣𝗘𝗡𝗚𝗜𝗥𝗜𝗠𝗔𝗡
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
➜ 𝘚𝘦𝘵𝘦𝘭𝘢𝘩 𝘱𝘦𝘮𝘣𝘢𝘺𝘢𝘳𝘢𝘯 𝘵𝘦𝘳𝘬𝘰𝘯𝘧𝘪𝘳𝘮𝘢𝘴𝘪 , 𝘮𝘢𝘬𝘢 𝘬𝘢𝘮𝘪 𝘢𝘬𝘢𝘯 𝘮𝘦𝘯𝘨𝘪𝘳𝘪𝘮𝘬𝘢𝘯 𝘓𝘪𝘯𝘬 𝘚𝘦𝘳𝘷𝘦𝘳 𝘋𝘪𝘴𝘤𝘰𝘳𝘥 .
➜ 𝘗𝘦𝘯𝘨𝘪𝘳𝘪𝘮𝘢𝘯 𝘊𝘰𝘸𝘰𝘯𝘤𝘺 / 𝘖𝘸𝘰 / 𝘖𝘸𝘰𝘬𝘦𝘴 𝘢𝘬𝘢𝘯 𝘥𝘪𝘭𝘢𝘬𝘶𝘬𝘢𝘯 𝘥𝘪 𝘚𝘦𝘳𝘷𝘦𝘳 𝘋𝘪𝘴𝘤𝘰𝘳𝘥.
➜ 𝘛𝘪𝘥𝘢𝘬 𝘱𝘦𝘳𝘭𝘶 𝘮𝘦𝘯𝘶𝘯𝘨𝘨𝘶 𝘴𝘢𝘮𝘱𝘢𝘪 𝘱𝘦𝘯𝘨𝘪𝘳𝘪𝘮𝘢𝘯 𝘥𝘳 𝘴𝘪𝘴𝘵𝘦𝘮 𝘴𝘢𝘮𝘱𝘢𝘪 𝘬𝘦 𝘬𝘢𝘭𝘪𝘢𝘯.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
𝗛𝗔𝗥𝗨𝗦 𝗗𝗜𝗣𝗘𝗥𝗛𝗔𝗧𝗜𝗞𝗔𝗡 !
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
➜ 𝘏𝘢𝘳𝘢𝘱 𝘮𝘦𝘯𝘢𝘯𝘺𝘢𝘬𝘢𝘯 𝘵𝘦𝘳𝘭𝘦𝘣𝘪𝘩 𝘥𝘢𝘩𝘶𝘭𝘶 𝘬𝘦𝘵𝘦𝘳𝘴𝘦𝘥𝘪𝘢𝘢𝘯 𝘭𝘪𝘮𝘪𝘵 𝘩𝘢𝘳𝘪𝘢𝘯 ( 𝘴𝘵𝘰𝘤𝘬 𝘴𝘦𝘭𝘢𝘭𝘶 𝘳𝘦𝘢𝘥𝘺 , 𝘵𝘦𝘳𝘬𝘢𝘥𝘢𝘯𝘨 𝘭𝘪𝘮𝘪𝘵 𝘶𝘯𝘵𝘶𝘬 𝘱𝘦𝘯𝘨𝘪𝘳𝘪𝘮𝘢𝘯 ).
➜ 𝙈𝙞𝙣𝙞𝙢𝙖𝙡 𝙇𝙀𝙑𝙀𝙇 10 , 𝘶𝘯𝘵𝘶𝘬 𝘮𝘦𝘮𝘶𝘥𝘢𝘩𝘬𝘢𝘯 𝘱𝘦𝘯𝘦𝘳𝘪𝘮𝘢𝘢𝘯 𝘓𝘪𝘮𝘪𝘵 𝘮𝘪𝘯𝘪𝘮𝘢𝘭 500𝘒 𝘊𝘰𝘸𝘰𝘯𝘤𝘺 / 𝘖𝘸𝘰𝘬𝘦𝘴.
➜ 𝙅𝙞𝙠𝙖 𝙖𝙠𝙪𝙣 𝙊𝙬𝙤 𝙠𝙖𝙡𝙞𝙖𝙣 𝙇𝙞𝙢𝙞𝙩 𝙖𝙩𝙖𝙪 𝙗𝙚𝙧𝙖𝙙𝙖 𝙙𝙞𝙗𝙖𝙬𝙖𝙝 𝙇𝙚𝙫𝙚𝙡 10, 𝘢𝘬𝘢𝘯 𝘮𝘦𝘮𝘱𝘦𝘳𝘭𝘢𝘮𝘣𝘢𝘵 𝘱𝘦𝘯𝘨𝘪𝘳𝘪𝘮𝘢𝘯 (𝘗𝘦𝘯𝘨𝘪𝘳𝘪𝘮𝘢𝘯 𝘴𝘦𝘤𝘢𝘳𝘢 𝘣𝘦𝘳𝘬𝘢𝘭𝘢 𝘴𝘦𝘴𝘶𝘢𝘪 𝘭𝘪𝘮𝘪𝘵 𝘬𝘢𝘭𝘪𝘢𝘯) 𝘢𝘵𝘢𝘶 𝘬𝘢𝘭𝘪𝘢𝘯 𝘮𝘦𝘯𝘢𝘪𝘬𝘢𝘯 𝘥𝘶𝘭𝘶 𝘓𝘦𝘷𝘦𝘭 𝘢𝘬𝘶𝘯 𝘖𝘸𝘰 𝘬𝘢𝘭𝘪𝘢𝘯 .

┗ 𝘽𝙪𝙙𝙖𝙮𝙖𝙠𝙖𝙣 𝙈𝙚𝙢𝙗𝙖𝙘𝙖 / 𝘽𝙚𝙧𝙩𝙖𝙣𝙮𝙖 , 𝙈𝙚𝙢𝙗𝙚𝙡𝙞 𝙗𝙚𝙧𝙖𝙧𝙩𝙞 𝙢𝙚𝙣𝙜𝙚𝙧𝙩𝙞 & 𝙥𝙖𝙝𝙖𝙢.
                </p>
              </div>
              <div className="p-6 pt-0">
                <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                <button
                  className="text-white align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:shadow-gray-900/20 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
                  type="button">
                  Add to Cart
                </button>
                </a>
              </div>
            </div>
             {/* Akhir DISCORD BOT OWO*/}
            </div>
            </div>
            <div className="py-20 mt-20">
           <div className="w-full my-15">
            </div>
            <h1 className="animateHeader text-2xl md:text-2xl sm:text-2xl lg:text-4xl font-extrabold underline underline-offset-8 decoration-sky-500 text-center text-white">
              <i className={"text-amber-400 mr-2"}/> Accepted Payment Method
              </h1>
            </div>
            <div className="col-span-auto">

            <div className="grid grid-cols-2 gap-x-11 gap-y-11 md:grid-cols-4 lg:grid-cols-5 flex-row md:flex sm:flex md:mx-auto mx-auto justify-center items-center w-full h-full mt-2 mb-4">
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`083 114 398 015`} animation="shift-away" arrow={false}>
                  <a >
                    <img width="100" className="rounded-lg" src="/img/logo dana.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`083 114 398 015`} animation="shift-away" arrow={false}>
                  <a >
                    <img width="100" className="rounded-lg" src="/img/logo gopay.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`9000044146521 a/n Putu Merta Perdana`} animation="shift-away" arrow={false}>
                  <a >
                    <img width="100" className="rounded-lg" src="/img/logomandi.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`andrih1997`} animation="shift-away" arrow={false}>
                  <a target="_blank" href="https://www.paypal.com/paypalme/andrih1997">
                    <img width="100" className="rounded-lg" src="/img/paypal.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`08886934142`} animation="shift-away" arrow={false}>
                  <a>
                    <img width="100" className="rounded-lg" src="/img/logo ovo.png"/>
                  </a>
                </Tippy>
              </div>
              <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                <Tippy content={`8550418127 a/n Indri Cahyani`} animation="shift-away" arrow={false}>
                  <a>
                    <img width="100" className="rounded-lg" src="/img/bca.png"/>
                  </a>
                </Tippy>
              </div>
            </div>
            </div>
            <div className="py-20"/>
    </>
  )
  }
